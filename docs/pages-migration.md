# Repository and Pages migration

## Names and compatibility

- Canonical repository: `https://github.com/tbols2721/mappaverbi`.
- Canonical site: `https://tbols2721.github.io/mappaverbi/`.
- Previous project site: `https://tbols2721.github.io/versevale/`.
- Do not create another repository called `versevale`: GitHub's repository
  redirects depend on that old name remaining unused.
- GitHub does not automatically redirect project Pages URLs after a repository
  rename. The old Pages URL may stop working. The rebuild intentionally uses
  the new site only, without creating a separate legacy redirect site or a
  duplicate application. Update bookmarks and shared URLs to the new path,
  preserving the Scripture hash. See [GitHub repository rename documentation](https://docs.github.com/en/repositories/creating-and-managing-repositories/renaming-a-repository).
- Both paths have the same origin, so existing browser-profile storage and
  legacy backup schema 1 remain accessible with the same `versevale:1` key.
  Native app identifiers and private interface preference are unchanged. Do not
  clear site data; export a backup to move between unrelated browser profiles.
- Relative build assets, manifest `id`, `start_url`, `scope` and service-worker
  registration let the same bundle run under the new Pages path, local preview
  and native root. The new cache namespace is specific to its exact scope.
  Older cached data at the old scope and unrelated caches are not deleted.
  An old installed PWA may still open its old offline copy until it reconnects;
  reinstall from the new path if necessary.

## Source gates and explicit release

The source CI continues to run all dependency, redacted-secret, CodeQL, unit,
browser, migration and native checks. Source merges alone do not publish the
website. A verified main-push web job uploads the complete
`mappaverbi-site-<source commit SHA>` static artifact, including `.nojekyll`,
`release.json` (exact source SHA), and the content-addressed `sw.js`. The
release marker is included in the precache revision. Use the artifact from the
exact main commit that passed **all** required checks, not a PR or an older
branch. Retention is seven days.

For a manually reproduced candidate, use installed Node.js 22 and the pinned
lockfile in a clean checkout of the exact source:

```sh
npm ci --ignore-scripts --no-fund --no-audit
npm audit --audit-level=high --registry=https://registry.npmjs.org
npm test
MAPPAVERBI_BUILD_SOURCE="$(git rev-parse HEAD)" npm run build
npm run test:browser
node tests/atlas.browser.mjs
node tests/migration.browser.mjs
```

The repository's Pages source remains the existing `gh-pages` branch root.
Before publication, verify the exact source SHA, the complete artifact and the
current remote `gh-pages` tip. Stage a clean artifact replacement in a separate
linked worktree based on that current tip, preserving branch history and
checking that all removed paths were superseded site assets. Commit the staged
artifact only after checking its file inventory against the verified build.
Publish using a normal, non-force fast-forward push after explicit authorization.
Do not change Pages visibility/source, branch protection, the canonical source
checkout, user data or app signing as part of this publication. If the remote
tip changed, stop and reconcile.

## After actual publication

First verify GitHub reports a successful Pages deployment at the new URL. Keep
a copy of the exact published static artifact locally as `dist/` and run:

```sh
MAPPAVERBI_BUILD_SOURCE=<exact-main-sha> npm run test:browser -- --published
```

The test checks the published release marker, byte-exact service worker and
every served static asset against the expected local artifact **before** running
all browser tests. The worker's content-addressed revision covers all precached
app assets. The hosting marker `.nojekyll` is verified in the staged branch, not
requested as an application asset. If any verified file differs, the result is
a failure, not an implicit rollback or acceptance of an earlier build. A manually dispatched **Check Mappa Verbi**
workflow on main with `verify_published=true` performs the same check using its
reproduced build. A reproducibility mismatch must be investigated using the
actual saved artifact rather than weakening the verification. Ordinary source
push/PR tests never require an unchanged or not-yet-deployed live site.

The migration acceptance uses both paths on a single disposable local origin
to verify unchanged Scripture hash routes, preserved existing profile data,
and independent offline cache scopes. It does not imply the old public URL
has been retained. Do not claim a physical Android/iPhone run from CI emulator
or simulator evidence alone.
