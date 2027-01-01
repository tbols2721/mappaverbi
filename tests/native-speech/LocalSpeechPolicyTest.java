package io.github.tbols2721.mappaverbi;
import java.util.Locale;
public class LocalSpeechPolicyTest {
    private static void check(boolean result) { if (!result) throw new AssertionError(); }
    public static void main(String[] args) {
        for (String l : new String[]{"en","es","la","en-US","es-419","la-VA"}) check(LocalSpeechPolicy.language(l));
        for (String l : new String[]{"fr","lat","en_US","EN","la\n","en-",null}) check(!LocalSpeechPolicy.language(l));
        check(LocalSpeechPolicy.matches("es-MX", new Locale("es", "ES")));
        check(!LocalSpeechPolicy.matches("la", Locale.ENGLISH));
        check(!LocalSpeechPolicy.matches("en", null));
        check(LocalSpeechPolicy.text("Dominus vobiscum.\n"));
        check(LocalSpeechPolicy.text("a".repeat(4000)));
        check(!LocalSpeechPolicy.text("a".repeat(4001)));
        check(!LocalSpeechPolicy.text("a\u0000b"));
        check(!LocalSpeechPolicy.text("\t\n"));
        check(LocalSpeechPolicy.request("verse-1_2"));
        check(!LocalSpeechPolicy.request("a/b"));
        check(!LocalSpeechPolicy.request("a".repeat(81)));
        LocalSpeechLifecycle lifecycle = new LocalSpeechLifecycle();
        var beforeFirstResume = lifecycle.capture(); check(!lifecycle.accepts(beforeFirstResume));
        lifecycle.resume(); var first = lifecycle.capture();
        check(lifecycle.accepts(first)); check(!lifecycle.accepts(beforeFirstResume));
        lifecycle.pause(); var paused = lifecycle.capture();
        check(!lifecycle.accepts(first)); check(!lifecycle.accepts(paused));
        lifecycle.resume(); var second = lifecycle.capture();
        check(lifecycle.accepts(second)); check(!lifecycle.accepts(first)); check(!lifecycle.accepts(paused));
        lifecycle.destroy(); check(lifecycle.destroyed()); check(!lifecycle.accepts(second));
        lifecycle.resume(); check(lifecycle.destroyed()); check(!lifecycle.accepts(lifecycle.capture()));
        System.out.println("Native speech Java input/language and lifecycle ticket policy passed");
    }
}
