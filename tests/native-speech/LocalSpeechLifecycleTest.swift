import Foundation

@main struct LocalSpeechLifecycleTest {
    static func main() {
        let lifecycle = LocalSpeechLifecycle()
        precondition(lifecycle.ticket() == nil && !lifecycle.matches(nil))
        lifecycle.activate()
        let issued = lifecycle.ticket()
        precondition(issued != nil && lifecycle.matches(issued))
        lifecycle.activate()
        precondition(lifecycle.matches(issued))
        lifecycle.invalidate()
        precondition(!lifecycle.matches(issued) && lifecycle.ticket() == nil)
        let inactive = lifecycle.ticket()
        lifecycle.activate()
        let resumed = lifecycle.ticket()
        precondition(resumed != nil && resumed != issued && lifecycle.matches(resumed))
        precondition(!lifecycle.matches(inactive) && !lifecycle.matches(issued))
        lifecycle.invalidate()
        lifecycle.invalidate()
        precondition(!lifecycle.matches(resumed))
        print("LocalSpeechLifecycle: active/stale/inactive/resume gates passed")
    }
}
