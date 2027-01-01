# MappaVerbi — Android and iPhone companion

MappaVerbi is the native companion to Mappa Verbi (formerly Versevale). Its
launcher display name is MappaVerbi; the proposed Android application ID and
iOS bundle identifier are both `io.github.tbols2721.mappaverbi` (under the GitHub
owner's namespace). This is not an App Store or Google Play registration.
The web title is Mappa Verbi and the canonical GitHub Pages path is
`/mappaverbi/`. Source editions and hash deep-link routes are unchanged. The native identifier, WebView origin,
`versevale:1` storage key and schema 1 are unchanged.

The app packages the same built React/Vite reader, scripture files, study
guides, map data, fonts, images and attribution notices in each native bundle.
The Capacitor WebView serves the bundle from its internal localhost origin:
Native compressed assets use .bin filenames (the original gzip bytes) to avoid Android AAPT stripping .gz extensions; the web build keeps .gz names. Native service worker code is removed from the copied bundle. No remote production URL, no remote navigation allowlist, no account, no
analytics, and no background sensor or location permissions. Capacitor includes
a native HTTP bridge by default. The native configuration explicitly sets
`plugins.CapacitorHttp.disabled=true` and `plugins.CapacitorCookies.disabled=true`
so the HTTP and cookie bridges cannot load; their native code remains bundled in
the Capacitor runtime. Android tests check that both plugins are unavailable,
without attempting a request. The Filesystem plugin still
contains its deprecated download API; MappaVerbi does not invoke it, and uses
only local cache file operations for user-initiated exports and one fixed
app-private interface preference file. The app does not make native network requests. This is not a guarantee of full
native network isolation: framework or plugin networking code still exists, and
iOS does not expose an Android-style Internet permission.
Android's application manifest omits the Internet permission, disallows cleartext
traffic and disables Android application backup. Release builds do not enable
WebView debugging. iOS uses WKWebView; the existing strict web CSP permits
connections only to its own bundled origin. Source links can open the system
browser on the user's action and require internet access there.

Notes, reading position and progress use the same existing local WebView state
schema in each app's separate sandbox. The interface choice is stored separately
in a fixed app-private, non-cloud Library file; it contains only Classic,
Emerald or Crimson (seven ASCII bytes in lowercase). The native reader shows
the new selection only after the local write and read-back succeed. Missing or
invalid content falls back to the existing localStorage preference or Classic.
This does not change backup schema 1 or guarantee durability after power loss.
Existing web data is not copied
automatically. Use explicit backup import/export to move it. Native exports and
PNG sharing use the OS share sheet and a dedicated private cache directory;
the current file stays available to the chosen receiver until a future export
clears old files or the OS purges cache. Backups remain unencrypted; a receiving
app or cloud destination may retain data after the user chooses it. iOS device
backup policy is managed by iOS; do not treat app-local notes as extra encrypted
vault data. Browser export content remains unchanged; new filenames use `mappaverbi-`. Native copy/link sharing
uses the canonical public Pages URL (`/mappaverbi/`), not the internal WebView URL. Android
Back closes the current sheet, or minimizes the reader at its root. Speech
availability and voices depend on the device WebView and OS.

## Signed Android release builds

The installable Android builds are published under
[GitHub Releases](https://github.com/tbols2721/mappaverbi/releases), with a
stable [latest APK link](https://github.com/tbols2721/mappaverbi/releases/latest/download/MappaVerbi.apk)
after the first successful signed release. The release uses a dedicated
MappaVerbi signing identity; only the public certificate fingerprint is
recorded in the repository. The pipeline verifies the exact checked main
source, Android package and increasing version, offline permissions and
bundled source marker, sole signer, checksum and release manifest. Each
checked update has an immutable version; the highest code is latest. Old
debug APKs cannot update to the new signing lineage. Export your journal backup before
changing it; local Study Along completion and interface preferences are not in
schema-1 backups and may be lost when switching signers. See [release policy](../release/README.md). No iPhone install
package is published by this Android release workflow.

## Build an isolated debug version

- Node.js 22+ and the committed npm lockfile; Capacitor core/CLI/Android/iOS
  are pinned to 8.7.2 (MIT). Capacitor plugins are also exact pins.
- Android: JDK 21, Android SDK 36 and AGP-compatible build tools. The Gradle wrapper
  is checksum-pinned; Android requires a current WebView supporting ES2022 and
  `DecompressionStream`. CI uses a fresh Android 15/API 35 emulator.
- iOS: macOS with Xcode 26+, iOS 17+ target; SPM rather than CocoaPods.

```sh
npm ci --ignore-scripts --no-fund --no-audit
npm audit --audit-level=high --registry=https://registry.npmjs.org
npm test
npm run mobile:sync -- android
(cd android && ./gradlew --no-daemon :app:assembleDebug)
# On an isolated emulator only:
npm run test:android
# macOS / Xcode only:
npm run mobile:sync -- ios
xcodebuild -project ios/App/App.xcodeproj -scheme App -sdk iphonesimulator \
  -configuration Debug -destination 'generic/platform=iOS Simulator' \
  CODE_SIGNING_ALLOWED=NO build
```

Native generated web copies and local SDK paths are ignored. Do not commit
build products, app signing keys, provisioning profiles, user data or caches.
The workflow builds a debug-signed test APK and an unsigned iOS Simulator
application artifact. These particular CI test artifacts are not store-ready packages; signed Android releases are a separate workflow. CI checks Android
cold startup with airplane mode, no Internet permission, scripture search,
chapter, canvas map, Android Back, native clipboard, and retained journal state
after force-stop. iOS CI verifies an unsigned simulator build and bundled
offline assets; physical iPhone behavior, share sheets, file import and speech
are not claimed verified by a compile alone. No store publication, signing
account, real device or live production deployment is used.

## Sources and attribution

The Capacitor-generated project scaffold and runtime are governed by their
upstream MIT notice ([copy](CAPACITOR-LICENSE.txt)); no new license is granted
for the project's content. Existing scripture/source notices remain intact.
See [Capacitor installing](https://capacitorjs.com/docs/v8/getting-started),
[Android](https://capacitorjs.com/docs/v8/android),
[iOS](https://capacitorjs.com/docs/v8/ios),
[Share API](https://capacitorjs.com/docs/v8/apis/share) and
[Filesystem privacy requirements](https://capacitorjs.com/docs/v8/apis/filesystem).
