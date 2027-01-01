# Agent guide

Read README.md and source attribution in the study data before making changes.

- Mappa Verbi runs in the browser without an account. Preserve local notes, reading position, progress, backups and stable shareable links. Keep personal data out of shared links and do not add analytics, remote services, or account requirements without authorization.
- Treat Scripture, doctrinal interpretation, historical geography and quotations as distinct evidence. Cite the stated edition and source; preserve data provenance and applicable licenses. Do not present conjectural locations as established journeys.
- Use `npm ci --ignore-scripts --no-fund --no-audit`, `npm test`, `npm run build` and `npm run test:browser`. Run browser verification with local synthetic data. Check reader, study navigation, backup/restore and offline behavior when touched.
- Keep npm audit, secret scanning and CodeQL gates; do not publish, replace existing releases, or alter deployment settings without approval. Do not commit user notes, credentials or build output.

- MappaVerbi native companion: keep Android/iOS shells on the same bundled offline
  web source, with the exact pinned Capacitor dependencies and package ID
  `io.github.tbols2721.mappaverbi`. Use the approved canonical Pages path `/mappaverbi/` and preserve all hash routes and the
  `versevale:1` storage key, schema 1, corpus load order (numeric chapter
  progress indexes), native identifier and independent, scope-specific service-worker caches.
  Preserve the old same-origin link compatibility plan and do not recreate the old
  repository slug. Verify the exact deployed build separately from source CI. See `mobile/README.md`. Do not add a remote
  WebView server, network/analytics plugins, broad file access, or requested
  device permissions without review. Run native tests only on an isolated
  emulator/simulator, never on a user's phone. Do not sign or publish to stores
  without authorization.
