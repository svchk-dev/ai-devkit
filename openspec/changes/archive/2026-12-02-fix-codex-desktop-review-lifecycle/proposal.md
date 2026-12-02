# Proposal

## Why

Codex Desktop can send the review task name without readable role or assignment
metadata. Devkit then sees a real reviewer finish but cannot associate it with
the prepared request. A recorded incomplete handoff also prompts the same
warning on later turns that only inspect the unchanged project.

## What Changes

- Associate a Desktop review using the exact task name in the prepared request
  and the corresponding separate child returned by the client.
- Preserve the existing review evidence checks and explicit reviewer role checks.
- Allow later read-only turns over unchanged task inputs to end after an explicit
  non-success handoff, keeping work pending.

## Capabilities

### New Capabilities

### Modified Capabilities

- `agent-development-workflow`: Desktop review identity and subsequent unchanged turns.

## Impact

Updates the shared agent runtime, regression tests and workflow documentation.
