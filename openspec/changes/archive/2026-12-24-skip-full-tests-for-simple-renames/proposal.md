# Proposal

## Why

Renaming a class or method and updating its callers can trigger the same full
test suite as a behavior change. A reference check usually answers the relevant
question faster. A critical indirect call may warrant a focused test.

## What Changes

- Skip the full suite for simple class and method renames that preserve logic
  and supported contracts. Check the diff and references first.
- Allow only tests of the affected functionality when a concrete critical risk
  warrants execution. A mechanical rename needs no tests by default.
- Show how to use existing verification profiles so review and completion can
  accept this scope without a full test run. Preserve explicit project policy,
  independent review and separate release requirements.

## Capabilities

### New Capabilities

### Modified Capabilities

- `development-toolkit` defines when the shared testing exception applies.
- `agent-development-workflow` covers selection, evidence and review of the
  reduced scope.

## Impact

Update shared testing and workflow guidance, the change and review skills, and
adapter documentation. Exercise the existing profile mechanism with a focused
workflow fixture. Keep ordinary code checks, release policy and existing
consumer settings intact.
