# Tasks

## 1. Shared testing and review rules

- [x] 1.1 Add the exception to `standards/testing.md` and link it from `standards/workflow.md`. Check the guidance against the class, method, critical callback and changed contract scenarios in the [testing specification](specs/development-toolkit/spec.md).
- [x] 1.2 Update the toolkit-owned change and review skills. Walk through a rename in a file with earlier edits and a rename mixed with new logic. Verify that the reviewer distinguishes the two and records only actual test results.
- [x] 1.3 Check the plugin build inputs for the affected skills. If distributed copies are affected, rebuild with `node tooling/build-codex-plugin.mjs` and verify the packaged copies match their sources.

## 2. Verification profiles and adoption

- [x] 2.1 Document a separate code profile for renames in `docs/adapter.md` and record adoption in the pending changelog. Confirm the example uses declared checks and explains explicit local and release requirements without changing ordinary profiles.
- [x] 2.2 Add a focused case in `tests/Node/workflow.test.mjs` with a full command that records invocation. Run the case by name and verify that rename checks and independent review allow completion without invoking or crediting that command.
- [x] 2.3 Extend the fixture to switch to the ordinary profile after a logic change. Verify by name that the prior evidence cannot satisfy the newly required checks and that a missing review still blocks completion.

## 3. Integration verification

- [x] 3.1 Run `make check-docs` and confirm both specification deltas and all documentation links pass.
- [x] 3.2 Obtain independent review of the final scope and actual results against the [workflow scenarios](specs/agent-development-workflow/spec.md), including the case where the user rules out a locally required full run.
