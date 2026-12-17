# Tasks

## 1. Diagnose the selected catalog during setup

- [x] 1.1 Extend the CLI fixtures in `tests/Node/codex-setup.test.mjs` with realistic local source paths, marketplace roots and a `local` version. Reproduce the missing warning for reuse of a pinned root and installation from an existing root export.
- [x] 1.2 Retain the selected plugin record in `adapters/codex/setup.mjs`, compare canonical source and catalog paths and adapt `next` as specified. Run `node --test tests/Node/codex-setup.test.mjs` and verify both legacy cases, fresh and reused dedicated installs, and a second project with a different lock. Assert the original JSON shape, opt-in and absence of automatic replacement or approval.
- [x] 1.3 Handle unknown layouts and optional lookup failures. Test missing and conflicting metadata, custom paths, lookalike prefixes, unavailable directories and a failed optional query. Verify sanitized guidance, unchanged setup success and continued failure without new opt-in for required inventory or installation errors.
- [x] 1.4 Explain the warning and unknown result in `README.md` and `docs/usage.md`. Include the Git pin example, local export, recovery of an omitted ref, rollback and checks for a stale cache or duplicate hooks. Record the change under `Unreleased` and run `make check-docs`.

## 2. Verify migration and integration

- [x] 2.1 Rehearse the documented replacement and rollback in disposable Codex homes for a v0.10.0 Git pin and a root export. Verify the warning before migration, the dedicated source and installed payload after migration, the restored warning on rollback, and preservation of unrelated settings and project opt-ins.
- [x] 2.2 Record the client build, hook source and seven native trust states after explicit review and two unchanged launches. Check that a changed fixture command still requires review. Report full desktop relaunch results separately from CLI inventories and flag unavailable coverage or recurring prompts.
- [x] 2.3 Run `make check`, record the results and obtain independent review of the final diff and evidence. Resolve findings and repeat affected checks before completion.
