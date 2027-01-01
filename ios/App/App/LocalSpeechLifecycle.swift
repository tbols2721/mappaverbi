import Foundation

// Native plugin methods arrive from Capacitor's background serial queue.
// A request must be issued and executed within the same active generation.
final class LocalSpeechLifecycle: @unchecked Sendable {
    private let lock = NSLock()
    private var active = false
    private var generation: UInt64 = 0

    func activate() {
        lock.lock(); defer { lock.unlock() }
        if !active { generation &+= 1; active = true }
    }
    func invalidate() {
        lock.lock(); defer { lock.unlock() }
        generation &+= 1; active = false
    }
    func ticket() -> UInt64? {
        lock.lock(); defer { lock.unlock() }
        return active ? generation : nil
    }
    func matches(_ ticket: UInt64?) -> Bool {
        lock.lock(); defer { lock.unlock() }
        return active && ticket == generation
    }
}
