# Tasks

## 1. Shared naming and review guidance

- [x] 1.1 Add the naming criteria and examples to `standards/coding.md`.
  Record the package change under `Unreleased`.
  Verify that the examples cover a predicate, a state-changing method, a class
  and a variable and that the guidance covers established naming contracts.
- [x] 1.2 Apply the shared naming criteria in both reviewer entry points.
  Update the Codex reviewer template and `devkit-review` skill. Verify on a small
  PHP diff that an independent reviewer reports an action-like cache predicate
  with a source location and correction and accepts an actual cache bypass.

## 2. Completion verification

- [x] 2.1 Cover the review-to-completion path in `tests/Node/workflow.test.mjs`.
  Deliver a matching completed review with a naming finding and create a current
  `complete` checkpoint with `requestCheckpoint()` in the test. With passing
  check results, assert that `Stop` blocks solely because the review is not
  passing. Correct the fixture and verify that fresh passing evidence and review
  allow `Stop` to close the task.
- [x] 2.2 Verify rejection and completion in a trusted native Codex session.
  Verify that the checkpoint command rejects the `complete` request because of
  the review and that `Stop` leaves the task open. After the correction and new
  passing review, verify that the checkpoint command succeeds and `Stop` closes
  the task. Record the client identity, observed outcomes and coverage limits.
- [x] 2.3 Run required repository checks and obtain independent review.
  Record the check results and have a separate read-only reviewer assess the
  final changes and evidence.
