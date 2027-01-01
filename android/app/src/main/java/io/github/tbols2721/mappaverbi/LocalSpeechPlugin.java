package io.github.tbols2721.mappaverbi;

import android.os.Bundle;
import android.os.Handler;
import android.os.Looper;
import android.speech.tts.TextToSpeech;
import android.speech.tts.UtteranceProgressListener;
import android.speech.tts.Voice;
import com.getcapacitor.JSObject;
import com.getcapacitor.Plugin;
import com.getcapacitor.PluginCall;
import com.getcapacitor.PluginMethod;
import com.getcapacitor.annotation.CapacitorPlugin;
import java.util.Comparator;
import java.util.Locale;
import java.util.Set;
import java.util.UUID;

/** One foreground, offline-reported voice request for bundled public Scripture/prayer text. No application network, disk or audio recording. */
@CapacitorPlugin(name = "LocalSpeech")
public class LocalSpeechPlugin extends Plugin {
    private final Handler main = new Handler(Looper.getMainLooper());
    private TextToSpeech engine;
    private boolean initialized, ready;
    private final LocalSpeechLifecycle lifecycle = new LocalSpeechLifecycle();
    private String activeRequest, activeUtterance;
    private int waitingAvailability;
    private Runnable watchdog;

    // Bind the OS service only after an explicit availability/read request in
    // the foreground. Merely launching the app does not initialize TTS.
    private void ensureEngine() {
        if (engine != null || initialized || lifecycle.destroyed()) return;
        try {
            engine = new TextToSpeech(getContext().getApplicationContext(), status -> main.post(() -> {
                if (lifecycle.destroyed()) return;
                initialized = true;
                ready = status == TextToSpeech.SUCCESS && engine != null;
                if (ready) {
                    try {
                        ready = engine.setOnUtteranceProgressListener(new UtteranceProgressListener() {
                            @Override public void onStart(String id) {}
                            @Override public void onDone(String id) { main.post(() -> complete(id, "end")); }
                            @Override public void onError(String id) { main.post(() -> complete(id, "error")); }
                            @Override public void onStop(String id, boolean interrupted) { main.post(() -> complete(id, "cancelled")); }
                        }) == TextToSpeech.SUCCESS;
                    } catch (RuntimeException ignored) { ready = false; }
                }
            }));
        } catch (RuntimeException ignored) { initialized = true; ready = false; }
    }

    private boolean localVoice(Voice voice, String language) {
        return voice != null && LocalSpeechPolicy.matches(language, voice.getLocale()) &&
                !voice.isNetworkConnectionRequired() && voice.getFeatures() != null &&
                !voice.getFeatures().contains(TextToSpeech.Engine.KEY_FEATURE_NOT_INSTALLED) &&
                !voice.getFeatures().contains(TextToSpeech.Engine.KEY_FEATURE_NETWORK_SYNTHESIS);
    }
    private Voice voice(String language) {
        if (!ready || lifecycle.destroyed() || engine == null) return null;
        try {
            Set<Voice> voices = engine.getVoices();
            if (voices == null) return null;
            Locale requested = Locale.forLanguageTag(language);
            return voices.stream().filter(v -> localVoice(v, language))
                    .sorted(Comparator.comparing((Voice v) -> !v.getLocale().equals(requested))
                            .thenComparing(Voice::getName)).findFirst().orElse(null);
        } catch (RuntimeException ignored) { return null; }
    }
    private void availability(PluginCall call, boolean available, String reason) {
        JSObject result = new JSObject(); result.put("available", available);
        if (!available) result.put("reason", reason);
        call.resolve(result);
    }
    @PluginMethod public void available(PluginCall call) {
        final String language = call.getString("language");
        final LocalSpeechLifecycle.Ticket ticket = lifecycle.capture();
        main.post(() -> {
            if (!LocalSpeechPolicy.language(language)) { availability(call, false, "invalid_language"); return; }
            if (!lifecycle.accepts(ticket)) { availability(call, false, "inactive"); return; }
            ensureEngine();
            if (initialized) { availability(call, voice(language) != null, "voice_unavailable"); return; }
            if (waitingAvailability >= 8) { availability(call, false, "initializing"); return; }
            waitingAvailability++;
            waitForVoice(call, language, ticket, android.os.SystemClock.uptimeMillis() + 5000);
        });
    }
    private void waitForVoice(PluginCall call, String language, LocalSpeechLifecycle.Ticket ticket, long deadline) {
        if (!lifecycle.accepts(ticket) || initialized || android.os.SystemClock.uptimeMillis() >= deadline) {
            waitingAvailability--;
            boolean active = lifecycle.accepts(ticket);
            boolean available = active && voice(language) != null;
            availability(call, available, !active ? "inactive" : initialized ? "voice_unavailable" : "initializing");
            return;
        }
        main.postDelayed(() -> waitForVoice(call, language, ticket, deadline), 100);
    }
    private void event(String request, String state) {
        JSObject data = new JSObject(); data.put("requestId", request); data.put("state", state);
        if ("error".equals(state)) data.put("reason", "speech_failed");
        notifyListeners("speechState", data);
    }
    private String clearActive() {
        String request = activeRequest;
        activeRequest = null; activeUtterance = null;
        if (watchdog != null) { main.removeCallbacks(watchdog); watchdog = null; }
        return request;
    }
    private void complete(String utterance, String state) {
        if (utterance != null && utterance.equals(activeUtterance)) event(clearActive(), state);
    }
    private void cancel(String state) {
        String previous = clearActive();
        if (engine != null) { try { engine.stop(); } catch (RuntimeException ignored) {} }
        if (previous != null) event(previous, state);
    }
    @PluginMethod public void speak(PluginCall call) {
        final String language = call.getString("language"), text = call.getString("text"), request = call.getString("requestId");
        final LocalSpeechLifecycle.Ticket ticket = lifecycle.capture();
        main.post(() -> {
            if (!LocalSpeechPolicy.language(language) || !LocalSpeechPolicy.text(text) || !LocalSpeechPolicy.request(request)
                    || text.length() > TextToSpeech.getMaxSpeechInputLength()) { call.reject("Invalid speech request", "invalid_request"); return; }
            if (!lifecycle.accepts(ticket)) { call.reject("Speech unavailable", "inactive"); return; }
            if (request.equals(activeRequest)) { call.reject("Request already active", "duplicate_request"); return; }
            ensureEngine();
            if (!initialized) { call.reject("Speech service is initializing; check voice availability first", "initializing"); return; }
            Voice selected = voice(language);
            if (selected == null) { call.reject("Installed local voice unavailable", "voice_unavailable"); return; }
            cancel("cancelled");
            try {
                if (engine.setVoice(selected) != TextToSpeech.SUCCESS || !selected.equals(engine.getVoice()) || !localVoice(engine.getVoice(), language)) {
                    call.reject("Installed local voice unavailable", "voice_unavailable"); return;
                }
                String utterance = UUID.randomUUID().toString();
                activeRequest = request; activeUtterance = utterance;
                Bundle options = new Bundle();
                if (engine.speak(text, TextToSpeech.QUEUE_FLUSH, options, utterance) != TextToSpeech.SUCCESS) {
                    clearActive(); call.reject("Speech unavailable", "speech_failed"); return;
                }
                watchdog = () -> { if (utterance.equals(activeUtterance)) cancel("error"); };
                main.postDelayed(watchdog, 300000);
                JSObject result = new JSObject(); result.put("accepted", true); call.resolve(result);
            } catch (RuntimeException ignored) { cancel("error"); call.reject("Speech unavailable", "speech_failed"); }
        });
    }
    @PluginMethod public void stop(PluginCall call) {
        final String request = call.getString("requestId");
        main.post(() -> {
            if (!LocalSpeechPolicy.request(request)) { call.reject("Invalid speech request", "invalid_request"); return; }
            if (request.equals(activeRequest)) cancel("cancelled");
            call.resolve();
        });
    }
    // BridgeActivity invokes these on the Android main thread. Invalidate the
    // generation immediately, before any previously posted speech runs.
    @Override protected void handleOnPause() { lifecycle.pause(); cancel("cancelled"); }
    @Override protected void handleOnResume() { lifecycle.resume(); }
    @Override protected void handleOnDestroy() {
        lifecycle.destroy(); cancel("cancelled");
        if (engine != null) { try { engine.shutdown(); } catch (RuntimeException ignored) {} engine = null; }
    }
}
