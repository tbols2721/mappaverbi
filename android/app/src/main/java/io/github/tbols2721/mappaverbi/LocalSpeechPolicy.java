package io.github.tbols2721.mappaverbi;

import java.util.Locale;
import java.util.regex.Pattern;

/** Pure validation shared by the bridge and offline host-side contract tests. */
final class LocalSpeechPolicy {
    static final int MAX = 4000;
    private static final Pattern LANGUAGE = Pattern.compile("(?:en|es|la)(?:-(?:[A-Z]{2}|[0-9]{3}))?");
    private static final Pattern REQUEST = Pattern.compile("[A-Za-z0-9_-]{1,80}");
    private static final Pattern CONTROL = Pattern.compile("[\\x00-\\x08\\x0B\\x0C\\x0E-\\x1F\\x7F]");
    static boolean language(String value) { return value != null && LANGUAGE.matcher(value).matches(); }
    static boolean request(String value) { return value != null && REQUEST.matcher(value).matches(); }
    static boolean text(String value) {
        return value != null && value.length() <= MAX && !value.trim().isEmpty() &&
                !CONTROL.matcher(value).find();
    }
    static boolean matches(String requested, Locale locale) {
        return language(requested) && locale != null && Locale.forLanguageTag(requested).getLanguage().equals(locale.getLanguage());
    }
    private LocalSpeechPolicy() {}
}
