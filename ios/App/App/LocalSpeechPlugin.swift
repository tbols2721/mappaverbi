import UIKit
import AVFoundation
import Capacitor
#if DEBUG && targetEnvironment(simulator)
import WebKit
#endif

// Speech is generated on-device by the installed OS voice. No network, recording,
// downloads, Personal Voice authorization, background playback or persisted text.
@objc(LocalSpeechPlugin)
public class LocalSpeechPlugin: CAPPlugin, CAPBridgedPlugin, AVSpeechSynthesizerDelegate {
    public let identifier = "LocalSpeechPlugin"
    public let jsName = "LocalSpeech"
    public let pluginMethods: [CAPPluginMethod] = [
        CAPPluginMethod(name: "available", returnType: CAPPluginReturnPromise),
        CAPPluginMethod(name: "speak", returnType: CAPPluginReturnPromise),
        CAPPluginMethod(name: "stop", returnType: CAPPluginReturnPromise)
    ]
    private let synthesizer = AVSpeechSynthesizer()
    private let lifecycle = LocalSpeechLifecycle()
    private var activeRequest: String?
    private var activeUtterance: AVSpeechUtterance?
    private var watchdog: DispatchWorkItem?
    private var observers: [NSObjectProtocol] = []

    private func validLanguage(_ value: String?) -> Bool {
        guard let value else { return false }
        return value.range(of: #"\A(?:en|es|la)(?:-(?:[A-Z]{2}|[0-9]{3}))?\z"#, options: .regularExpression) != nil
    }
    private func validRequest(_ value: String?) -> Bool {
        guard let value else { return false }
        return value.range(of: #"\A[A-Za-z0-9_-]{1,80}\z"#, options: .regularExpression) != nil
    }
    private func validText(_ value: String?) -> Bool {
        guard let value, value.utf16.count <= 4000, !value.trimmingCharacters(in: .whitespacesAndNewlines).isEmpty else { return false }
        return value.unicodeScalars.allSatisfy { scalar in
            scalar.value == 9 || scalar.value == 10 || scalar.value == 13 || (scalar.value >= 32 && scalar.value != 127)
        }
    }
    private func voice(_ language: String) -> AVSpeechSynthesisVoice? {
        let base = language.split(separator: "-").first
        // Enumerate available device voices; do not ask for a default or download a voice.
        return AVSpeechSynthesisVoice.speechVoices().filter {
            $0.language.split(separator: "-").first == base && !$0.voiceTraits.contains(.isPersonalVoice)
        }.sorted { left, right in
            let l = left.language == language, r = right.language == language
            return l == r ? left.identifier < right.identifier : l
        }.first
    }
    private var foreground: Bool { UIApplication.shared.applicationState == .active }

    override public func load() {
        DispatchQueue.main.async { [weak self] in
            guard let self else { return }
            self.synthesizer.delegate = self
            // Scene-based UIKit apps may not receive the corresponding application delegate callbacks.
            for name in [UIScene.willDeactivateNotification, UIApplication.willResignActiveNotification,
                         UIApplication.didEnterBackgroundNotification] {
                self.observers.append(NotificationCenter.default.addObserver(forName: name, object: nil, queue: .main) { [weak self] _ in
                    self?.lifecycle.invalidate()
                    self?.cancel(state: "cancelled")
                })
            }
            for name in [UIScene.didActivateNotification, UIApplication.didBecomeActiveNotification] {
                self.observers.append(NotificationCenter.default.addObserver(forName: name, object: nil, queue: .main) { [weak self] _ in
                    if self?.foreground == true { self?.lifecycle.activate() }
                })
            }
            if self.foreground { self.lifecycle.activate() }
        }
    }
    deinit {
        lifecycle.invalidate()
        watchdog?.cancel()
        for observer in observers { NotificationCenter.default.removeObserver(observer) }
    }
    private func emit(_ request: String, _ state: String) {
        var data: [String: Any] = ["requestId": request, "state": state]
        if state == "error" { data["reason"] = "speech_failed" }
        notifyListeners("speechState", data: data)
    }
    private func clearActive() -> String? {
        let request = activeRequest
        activeRequest = nil
        activeUtterance = nil
        watchdog?.cancel(); watchdog = nil
        return request
    }
    private func cancel(state: String) {
        let previous = clearActive()
        if synthesizer.isSpeaking || synthesizer.isPaused { synthesizer.stopSpeaking(at: .immediate) }
        if let previous { emit(previous, state) }
    }
    private func complete(_ utterance: AVSpeechUtterance, state: String) {
        guard utterance === activeUtterance, let request = clearActive() else { return }
        emit(request, state)
    }
    public func speechSynthesizer(_ synthesizer: AVSpeechSynthesizer, didFinish utterance: AVSpeechUtterance) {
        DispatchQueue.main.async { [weak self] in self?.complete(utterance, state: "end") }
    }
    public func speechSynthesizer(_ synthesizer: AVSpeechSynthesizer, didCancel utterance: AVSpeechUtterance) {
        DispatchQueue.main.async { [weak self] in self?.complete(utterance, state: "cancelled") }
    }
    @objc func available(_ call: CAPPluginCall) {
        let ticket = lifecycle.ticket()
        DispatchQueue.main.async { [weak self] in
            guard let self, self.foreground, self.lifecycle.matches(ticket) else { call.resolve(["available": false, "reason": "inactive"]); return }
            guard let language = call.getString("language"), self.validLanguage(language) else { call.resolve(["available": false, "reason": "invalid_language"]); return }
            if self.voice(language) != nil { call.resolve(["available": true]) }
            else { call.resolve(["available": false, "reason": "voice_unavailable"]) }
        }
    }
    @objc func speak(_ call: CAPPluginCall) {
        let ticket = lifecycle.ticket()
        DispatchQueue.main.async { [weak self] in
            guard let self, self.foreground, self.lifecycle.matches(ticket) else { call.reject("Speech unavailable", "inactive"); return }
            guard let language = call.getString("language"), self.validLanguage(language),
                  let text = call.getString("text"), self.validText(text),
                  let request = call.getString("requestId"), self.validRequest(request) else { call.reject("Invalid speech request", "invalid_request"); return }
            guard request != self.activeRequest else { call.reject("Request already active", "duplicate_request"); return }
            guard let selected = self.voice(language) else { call.reject("Installed local voice unavailable", "voice_unavailable"); return }
            self.cancel(state: "cancelled")
            let utterance = AVSpeechUtterance(string: text)
            utterance.voice = selected
            self.activeRequest = request; self.activeUtterance = utterance
            self.synthesizer.speak(utterance)
            let timeout = DispatchWorkItem { [weak self, weak utterance] in
                guard let self, let utterance, utterance === self.activeUtterance else { return }
                self.cancel(state: "error")
            }
            self.watchdog = timeout
            DispatchQueue.main.asyncAfter(deadline: .now() + 300, execute: timeout)
            call.resolve(["accepted": true])
        }
    }
    @objc func stop(_ call: CAPPluginCall) {
        DispatchQueue.main.async { [weak self] in
            guard let request = call.getString("requestId"), self?.validRequest(request) == true else { call.reject("Invalid speech request", "invalid_request"); return }
            if request == self?.activeRequest { self?.cancel(state: "cancelled") }
            call.resolve()
        }
    }
}

// Capacitor's documented app-local registration. The scene and the storyboard
// use the same subclass so the plugin is registered regardless of launch path.
class MappaBridgeViewController: CAPBridgeViewController {
    override func capacitorDidLoad() {
        bridge?.registerPluginInstance(LocalSpeechPlugin())
        #if DEBUG && targetEnvironment(simulator)
        if ProcessInfo.processInfo.arguments.contains("--mappa-ci-speech-smoke") {
            pollSpeechSmoke(started: false, remaining: 240)
        }
        #endif
    }
    #if DEBUG && targetEnvironment(simulator)
    // Compiled out of release and physical-device builds. Explicit isolated CI
    // launch argument only; no external input, notes, arbitrary text or logs.
    private func pollSpeechSmoke(started: Bool, remaining: Int) {
        guard remaining > 0 else { writeSpeechSmoke("timeout"); return }
        DispatchQueue.main.asyncAfter(deadline: .now() + 0.5) { [weak self] in
            guard let self else { return }
            guard let web = self.webView, UIApplication.shared.applicationState == .active else {
                self.pollSpeechSmoke(started: started, remaining: remaining - 1)
                return
            }
            let script = started ? "window.__mappaCISpeechState || 'waiting'" : Self.speechSmokeScript
            web.evaluateJavaScript(script) { [weak self] result, error in
                guard let self else { return }
                if error != nil { self.writeSpeechSmoke("bridge-error"); return }
                guard let value = result as? String else { self.writeSpeechSmoke("bridge-error"); return }
                if value == "waiting-for-bridge" {
                    self.pollSpeechSmoke(started: false, remaining: remaining - 1)
                } else if value == "started" || value == "waiting" {
                    self.pollSpeechSmoke(started: true, remaining: remaining - 1)
                } else if value == "background-requested" {
                    self.writeSpeechSmoke(value)
                    self.pollSpeechSmoke(started: true, remaining: remaining - 1)
                } else {
                    self.writeSpeechSmoke(value)
                }
            }
        }
    }
    private func writeSpeechSmoke(_ state: String) {
        let allowed = ["pass-no-voice", "pass-voice-lifecycle", "background-requested", "timeout", "bridge-error", "failed"]
        let failure = #"\Afailed-(?:invalid|availability|no-voice|listener|initial-accept|initial-end|stop-accept|stop-event|background-accept|background-cancel|resume-availability|resumed-accept|resumed-end|event-count)-(?:assertion|timeout|duplicate|wrong-state|inactive|voice-unavailable|rejected)\z"#
        let safeFailure = state.range(of: failure, options: .regularExpression) != nil
        let value = allowed.contains(state) || safeFailure ? state : "failed"
        let target = FileManager.default.temporaryDirectory.appendingPathComponent("speech-ci-state.txt")
        try? Data((value + "\n").utf8).write(to: target, options: .atomic)
    }
    // The exact public-domain DRC Psalm 22:2 text is supplied to the actual
    // native plugin. No arbitrary input or persisted user content is read.
    private static let speechSmokeScript = #"""
    (() => {
        const c=window.Capacitor;
        if (!c?.isNativePlatform?.() || !c.isPluginAvailable?.('LocalSpeech')) return 'waiting-for-bridge';
        if (window.__mappaCISpeechState) return 'started';
        window.__mappaCISpeechState='waiting';
        const set=s=>{window.__mappaCISpeechState=s};
        const p=c.Plugins.LocalSpeech;
        const verse='He hath set me in a place of pasture. He hath brought me up, on the water of refreshment:';
        (async()=>{
            let listener, phase='invalid';
            let failure='assertion';
            try {
                const invalid=await p.available({language:'zz'});
                if(invalid.available!==false || invalid.reason!=='invalid_language') throw Error();
                phase='availability';
                const a=await p.available({language:'en'});
                if(a.available===false && a.reason==='voice_unavailable'){
                    // Assert true native rejection as well as capability result.
                    phase='no-voice';
                    let rejected=false;
                    try{await p.speak({text:verse,language:'en',requestId:'ci-unavailable'})}catch(e){rejected=e.code==='voice_unavailable'}
                    if(!rejected)throw Error();
                    set('pass-no-voice');return;
                }
                if(a.available!==true)throw Error();
                const events=[];
                phase='listener';
                listener=await p.addListener('speechState',event=>events.push({id:event.requestId,state:event.state}));
                const wait=async(id,state)=>{
                    const until=Date.now()+30000;
                    while(Date.now()<until){
                        const found=events.filter(event=>event.id===id);
                        if(found.length){if(found.length!==1){failure='duplicate';throw Error();}if(found[0].state!==state){failure='wrong-state';throw Error();}return;}
                        await new Promise(r=>setTimeout(r,100));
                    }
                    failure='timeout';throw Error();
                };
                phase='initial-accept';
                if((await p.speak({text:verse,language:'en',requestId:'ci-one'})).accepted!==true)throw Error();
                phase='initial-end';await wait('ci-one','end');
                const long=Array(24).fill(verse).join(' ');
                phase='stop-accept';
                if((await p.speak({text:long,language:'en',requestId:'ci-stop'})).accepted!==true)throw Error();
                phase='stop-event';await p.stop({requestId:'ci-stop'}); await wait('ci-stop','cancelled');
                phase='background-accept';
                if((await p.speak({text:long,language:'en',requestId:'ci-background'})).accepted!==true)throw Error();
                set('background-requested');
                // Hosted harness backgrounds our fresh simulator app, then
                // reactivates it. No app-side fake lifecycle notification.
                phase='background-cancel';await wait('ci-background','cancelled');
                phase='resume-availability';
                let resumed;
                const resumeDeadline=Date.now()+15000;
                do { resumed=await p.available({language:'en'}); if(resumed.available===true)break; if(resumed.reason!=='inactive'){failure=resumed.reason==='voice_unavailable'?'voice-unavailable':'assertion';throw Error();} await new Promise(r=>setTimeout(r,250)); } while(Date.now()<resumeDeadline);
                if(resumed.available!==true){failure='inactive';throw Error();}
                phase='resumed-accept';
                if((await p.speak({text:verse,language:'en',requestId:'ci-resumed'})).accepted!==true)throw Error();
                phase='resumed-end';await wait('ci-resumed','end');
                phase='event-count';if(events.length!==4)throw Error();
                set('pass-voice-lifecycle');
            }catch(e){
                // Diagnostics use only fixed codes, never native exception messages, voice identifiers or text.
                if(e?.code==='inactive')failure='inactive';else if(e?.code==='voice_unavailable')failure='voice-unavailable';
                set('failed-'+phase+'-'+failure);
            }
            finally{if(listener)await listener.remove().catch(()=>{})}
        })();
        return 'started';
    })()
    """#
    #endif
}
