# Privacy and support readiness

This is preparation for a possible future store submission, not a store
approval or a completed privacy declaration. The public static sources
`public/privacy.html` and `public/support.html` are generated from
`src/privacyContent.js` using `node scripts/render-policy.mjs`. They share the
same content as the in-app Settings notice and are included in the
service-worker cache on web builds. Native packaging includes these static
files; the in-app disclosure itself does not require external navigation.

## Current implementation evidence

- `src/storage.js` and `src/main.jsx`: schema-1 local journal, bookmarks,
  progress and reading settings; explicit backup download/import. No app
  encryption, account management or server-side journal synchronization.
- `src/studyAlongProgress.js`, `src/interface.js`: separate local
  preference keys and the fixed app-private native interface preference.
  The planned mode/workspace additions have separate storage, not schema-1.
- `src/mobile.js`: optional Clipboard, Share, native app-cache export and
  app Back handling. Old app-owned export caches are pruned on new export;
  exported or recipient copies are outside app control.
- `src/main.jsx`, `src/RosaryGuide.jsx`: speech synthesis through browser
  and OS facilities, compatible local voices preferred, default English
  possibility if the browser reports no voices.
- `src/scripture.js`, `src/verseStudy.js`, `src/AtlasChart.jsx`,
  `scripts/worker.js`: same-origin assets, content-addressed offline cache and
  online web update checks. Native bundles are included by packaging.
- `capacitor.config.json`: no remote server override, navigation allowlist
  empty, mixed content and cleartext disabled, Capacitor HTTP/cookies disabled.
- `android/app/src/main/AndroidManifest.xml`: Android standard app backup
  disabled, no explicit permission declarations in the app manifest.
  Device-transfer behavior and merged dependency manifests need final
  release-level review; this is not an assertion about all OS services.
- `ios/App/App/PrivacyInfo.xcprivacy`: declares no tracking or collected data
  and a file-timestamp required-reason API. This checked-in declaration is
  not proof of a final release's complete SDK behavior or correct App Store
  privacy answers.

The public repository metadata was checked: issues are enabled and the
repository is public. The support link therefore warns never to post
sensitive notes, religious information, backups or personal screenshots.
No private contact address is invented.

## Why no app-wide "clear all" button in this release

A safe reset must coordinate the running journal state, its persistence
effect, separate preference stores, native file write/readback, app-owned
export cache and newer modes/workspace keys. Removing one localStorage key
while the app runs can cause its persistence effect to recreate it. A
blanket clear can destroy unrelated same-origin content. Native/export
cleanup can partially fail, and copies held by the OS or recipients are
not controllable by this app. This release documents the existing explicit
note/bookmark removal and platform site/app data controls, with a backup
warning; it does not perform deletion or claim that all copies are erased.
A future reset must be designed with scoped storage keys and fixed
app-private paths, explicit in-app confirmation, actual browser and native
synthetic failure/recovery tests, and an honest partial-failure result.

## Requirements to recheck before public store submission

- [Apple App Review Guidelines, privacy section](https://developer.apple.com/app-store/review/guidelines/#privacy):
  verify final binary and dependencies, privacy policy URL, in-app access,
  support route/contact expectations and applicable privacy-manifest reasons.
- [Apple App Store privacy information](https://developer.apple.com/help/app-store-connect/manage-app-information/manage-app-privacy/):
  complete final disclosures using the actual release's behavior.
- [Google Play User Data policy](https://support.google.com/googleplay/android-developer/answer/10144311):
  publish the policy URL, verify privacy contact route and retention/removal
  disclosures; its public issue tracker may not satisfy all private-contact
  expectations. Confirm scope with the actual publisher before submission.
- [Google Play Data safety](https://support.google.com/googleplay/android-developer/answer/10787469):
  review final release, third-party processing and user-directed sharing.
- [GitHub Pages hosting documentation](https://docs.github.com/en/pages/getting-started-with-github-pages/what-is-github-pages):
  hosting logs visitor IP addresses for security. Do not equate no in-app
  telemetry with no third-party processing.

Verify the deployed public URLs and exact app version; complete rights,
platform and jurisdictional review before any store publishing. This work
does not create a store listing, claim licensing of the full application or
make a legal/privacy compliance guarantee.
