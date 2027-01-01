# Full-screen atlas safe areas
The atlas is a full-height dialog, rather than an ordinary content sheet. Keep
its fixed title and Close/Back controls below platform status and cutout insets,
and end its scrollable content above the bottom system navigation gesture area.
The map zoom and reset controls remain 48 CSS-pixel targets. In landscape,
protect both lateral cutout edges. Ordinary browser zero-inset behavior is
preserved; 200% text expands the title instead of clipping it.

Use the maximum of CSS `env(safe-area-inset-*)` and Capacitor 8's existing
`--safe-area-inset-*` properties, never add the two. The pinned Capacitor 8
System Bars implementation consumes and zeros insets for older WebViews where
the native container adds padding, and supplies the insets on supported
edge-to-edge WebViews. No activity, manifest, device settings or permissions
change. References: [Capacitor 8 System Bars](https://capacitorjs.com/docs/v8/apis/system-bars)
and [Android window insets for WebView](https://developer.android.com/develop/ui/views/layout/webapps/understand-window-insets).

Actual Chromium tests exercise the full Atlas entry with zero and synthetic
notch/gesture CSS properties, portrait, short phone at 200% text, landscape
cutouts, scroll-to-bottom, unforced zoom/reset and Close. These synthetic
insets do not establish physical Android or iPhone acceptance. The protected
release must run its native builds/emulator acceptance separately; a native acceptance assertion checks actual OS/Capacitor CSS inset values, hit-tested Close, safe scroll bounds and unforced 48px zoom. Verify
the actual system-bar values and physical display at owner testing.
