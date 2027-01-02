# MappaVerbi signed Android builds

Install from [the Android release list](https://github.com/tbols2721/mappaverbi/releases)
or [latest APK](https://github.com/tbols2721/mappaverbi/releases/latest/download/MappaVerbi.apk)
after the first successful release. Each version contains:

- `MappaVerbi.apk` — signed, installable Android APK.
- `MappaVerbi.apk.sha256` — SHA-256 hash of that exact file.
- `release-metadata.json` — exact protected-main source commit, application ID,
  version name/code, tag, APK digest and signing certificate SHA-256.

Inspect the checksum before installing, for example by running
`sha256sum -c MappaVerbi.apk.sha256` beside the downloaded APK. The pinned
public certificate is [signing-cert.sha256](signing-cert.sha256); compare the
installed/file signer with Android SDK `apksigner verify --print-certs MappaVerbi.apk`.
The APK is not a Google Play publication.

The earlier debug APKs are signed by a different Android debug identity.
Android will reject an in-place update from those APKs to the new dedicated
release signer. Export the journal/reading backup first. Study Along completion
and interface preferences are stored outside schema-1 backups and can be lost
when switching signing identities. Do not uninstall an
existing app simply to test the new APK. The user must choose whether to replace
an incompatible existing installation and restore their data. Once installed
with the new release key, later releases with increasing version codes and
the same signer can update in place. The package ID and backup schema do not
change. No iPhone install package is included; iPhone CI remains an unsigned
simulator build.

## Release policy

Every push to protected `main` starts the web/security checks, real native
Android and iPhone checks, and this release workflow. The workflow requires
both exact successful push runs on that source SHA, all four named completed
successful jobs, and a source on the protected main first-parent history.
Pull requests build and validate synthetic signed fixtures only; they never
sign with the release key or publish a release. Manual recovery uses the
explicit `publish_release` input on main and also requires exact passed push
checks. A failed, missing, skipped, canceled or other-commit gate is a failure,
not a release.

The Android versionCode is `1000 + git rev-list --first-parent --count <source>`
within the supported Android integer bound. Main is protected against
non-fast-forward changes; do not rewrite that history. The versionName is
`1.0.<versionCode>` and tag is `android-v1.0.<versionCode>`. This provides a
deterministic immutable version per checked source, including superseded
successful main commits, without requiring manual native version bumps. The canonical changelog must be curated for that exact next version. An older
checked commit may finish later; the highest managed numeric version is
always selected as GitHub's latest release. Releases do not overwrite any
existing tag or asset. The GitHub Actions [queue:max](https://docs.github.com/en/actions/how-tos/write-workflows/choose-when-workflows-run/control-workflow-concurrency)
setting serializes up to 100 pending main release runs instead of replacing
the previous pending run. Queue overflow or the bounded one-hour gate wait requires rerunning
the original exact source run after its blocker is resolved.

The unsigned release job packages the exact source marker and tests identity,
version, non-debuggability, no Internet permission, disabled native HTTP/cookie
bridges, bundled offline assets, ZIP alignment and signer/version negative
cases. It builds two increasing version codes from the same source, signs them
with a disposable synthetic identity, installs/updates them on one isolated
throwaway emulator, and checks the synthetic saved bookmark and unchanged
first-install time. This fixture is not the production distribution key; the
production signed APK is separately verified against the public certificate,
expected APK metadata and earlier signed release. No fixture key/APK is
uploaded, and no release is tested on a user's physical device.

## Dedicated release key and recovery

The GitHub environment `mappaverbi-release` must be restricted to main and
contain encrypted secret names `MAPPAVERBI_RELEASE_KEYSTORE_B64` and
`MAPPAVERBI_RELEASE_PASSWORD`. The former is the dedicated PKCS12 keystore
encoded as base64; the latter supplies the store and key password. Fixed
alias: `mappaverbi-release`. The release key is never shared with another app.
Only the public certificate digest is checked into the source tree. Keep the
encrypted recovery copy under the owner's control: losing the signing key
prevents compatible APK upgrades. Do not put credential values in source,
logs, artifact names, issue text, or command arguments.

The signer receives only the checked unsigned APK and signing environment
secrets. It decodes the key in a private temporary file, compares its public
certificate to the pin, signs, verifies the sole signer and v2/v3 signatures,
and removes the temporary key before uploading the signed distribution only.
The separately permissioned publication job cannot access signing secrets.
It creates a draft, uploads only missing assets, downloads and verifies every
uploaded byte, rechecks source gates and publishes only the complete draft.
A retry of an existing valid release verifies it and can reconcile the stable
latest pointer without overwriting anything. A partial draft may resume only
where its existing assets exactly match the verified APK/metadata; a conflicting
draft or tag fails closed and needs explicit repair. Do not delete published
release tags or assets to recover a failed release.

The source checkout and GitHub Pages website deployment remain independent.


## Version-matched changelog

`release/changelog.json` is the canonical source. Before the next protected
main change, move the previous entry into history only after checking its
actual Android release tag, source commit, source date and publication time.
Write concise factual notes for the next deterministic first-parent version;
regenerate `CHANGELOG.md` using `node scripts/changelog.mjs --write` and check
it with `--check`. The JSON uses deterministic two-space indentation, unique keys and plain prose. Do not claim web or iPhone publication from Android dates.
The checked web build and signed APK contain the same source/version notes.
Settings → What's new works offline. Ordinary developer builds are labeled
unreleased, and synthetic upgrade APKs carry their exact fixture version
without claiming publication. Production checks reject an incorrect or missing
version, date, source, news payload or changed existing release body before
signing/publication. Old genuine pre-introduction APKs remain valid without
the new member. Delayed publication retries validate the exact selected main commit’s canonical notes and first-parent version rather than the retry checkout’s notes. Never rewrite a published release to conceal a mismatch.

A protected-main version that fails its release gate is not a release. Schema 2
accounts for every retained integer version from the oldest verified history entry
through the next candidate. Add a skipped record only after confirming its exact
first-parent source and numeric version, the relevant failed gate, and that no
matching release was published. Its only fields are versionCode, source and a plain
reason. Never assign it a publication date, promote it to released history, link to
a nonexistent release, reuse its number or retry publishing that skipped source.
Skipped records are distinct from actual released entries in the app and repository.
Older schema 1 artifacts remain valid only with their original contiguous history.
The validators check a unique, disjoint, fully accounted sequence and compare the
skipped source against checked first-parent history. The release declares the newly
available features only once, on the version that actually passes all gates.
