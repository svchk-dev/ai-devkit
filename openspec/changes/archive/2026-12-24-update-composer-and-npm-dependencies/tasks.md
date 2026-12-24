# Tasks

## 1. Resolve source and integration dependencies

- [x] 1.1 Review public runtime ranges and update the complete root Composer graph against the [inventory](design.md#resolution-targets). Verify exact shared versions, the PHPUnit ceiling and absence of fixture-only development tools. Run strict validation, locked audit and actual platform checks.
- [x] 1.2 Update dependency selections in `tests/Consumer/run.mjs` and any maintained integration recipes. Inspect generated application and package locks, including the matching framework replacement of Illuminate components. Preserve synthetic versions, negative cases and independent profiles. Run `make test-consumer`.
- [x] 1.3 Verify clean development and runtime-only installs and the previous saved-lock recovery. Test existing and incoming PHP lines in isolation. Update development notes and any applicable pending changelog entry to match tested support.

## 2. Upgrade local specification tooling

- [x] 2.1 Refresh all direct and transitive npm packages, including local OpenSpec 2.4.2 and the scoped tar constraint. Compare nested entries with the inventory. Run clean `npm ci --ignore-scripts`, `npm audit --package-lock-only` and archive-listing verification.
- [x] 2.2 Verify local list, status, instructions and strict validation on existing specifications and both active dependency changes. Rehearse scaffolding in a disposable directory. Review any required upstream-generated changes, provenance and distribution exclusions. Verify no private usage details enter the repository or package.

## 3. Accept the full selection

- [x] 3.1 Run `make setup`, `make check`, `make test-consumer`, `make agent-conventions` and `make check-docs` with the settled inputs. Verify lock stability, profile-specific discovery, deliberate violation detection, update, restoration, removal and runtime HTTP behavior.
- [x] 3.2 Collect the required receipts for the selected [verification profile](../../../../devkit.json) before review. For `tooling`, include the compatibility check with `make agent-rehearsal`. Record unavailable trusted-client coverage separately from local results.
- [x] 3.3 Record exact package comparisons, audit and verification results. Obtain separate independent review, correct confirmed findings and rerun affected checks without publishing a release.
