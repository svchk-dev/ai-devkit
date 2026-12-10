## 1. Package the shared plugin

- [x] 1.1 Capture the reported baseline in a disposable Git catalog and isolated Codex home. Record the build and hook states before and after a reflog-only change, including any failure to reproduce.
- [x] 1.2 Move the manifest, point the marketplace at the dedicated directory and generate the tracked files from canonical sources. Document regeneration and test two clean builds for identical paths, modes and bytes.
- [x] 1.3 Add a Node test to the normal gate that rejects drift, extra files, links and missing dependencies. Compare a Git checkout and index export, including unrelated changes outside the plugin. Confirm neither installation contains Git metadata.
- [x] 1.4 Include the plugin in both distributions and verify that Composer source and dist installs of the same lock pass sync check with one shared adapter. Confirm the adapter hook path resolves and Boost discovers both skills once.

## 2. Verify client behavior and migration

- [x] 2.1 Run the installed plugin away from the source checkout. Test all seven registrations, both skill directories, trusted dispatch with current and earlier compatible locks, inactive projects, denied trust and mismatched selections.
- [x] 2.2 Exercise Git registration and first-time local catalog setup in isolated clients. Record actual installed contents and skill discovery. Approve through Codex, restart twice, refresh after checkout metadata changes and reinstall identical contents retaining approvals. Verify all seven remain approved and observe a hook execute.
- [x] 2.3 Change a harmless fixture hook command. Verify Codex requires fresh review and the changed command cannot run before approval. Record native results and any unverified desktop or CLI coverage.
- [x] 2.4 Rehearse migration and rollback from pinned Git and exported catalogs. Verify setup reuse preserves user selection. Update the quick start, usage guide and pending release notes with tested replacement steps, possible one-time review and fresh-session checks.

## 3. Integration verification

- [x] 3.1 Run `make check`, record results and client evidence without personal settings, and obtain independent review of the final scope and verification. Resolve findings and repeat affected checks.
