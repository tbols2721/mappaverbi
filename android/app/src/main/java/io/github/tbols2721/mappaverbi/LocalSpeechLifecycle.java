package io.github.tbols2721.mappaverbi;

/** An immutable generation ticket prevents queued plugin calls from surviving a pause/resume. */
final class LocalSpeechLifecycle {
    static final class Ticket {
        final boolean foreground, destroyed;
        Ticket(boolean foreground, boolean destroyed) { this.foreground = foreground; this.destroyed = destroyed; }
    }
    // Android Activity lifecycle callbacks write on main; bridge callers can capture on another thread.
    private volatile Ticket current = new Ticket(false, false);
    Ticket capture() { return current; }
    boolean accepts(Ticket ticket) { return ticket == current && ticket.foreground && !ticket.destroyed; }
    boolean destroyed() { return current.destroyed; }
    void resume() { if (!current.destroyed) current = new Ticket(true, false); }
    void pause() { if (!current.destroyed) current = new Ticket(false, false); }
    void destroy() { current = new Ticket(false, true); }
}
