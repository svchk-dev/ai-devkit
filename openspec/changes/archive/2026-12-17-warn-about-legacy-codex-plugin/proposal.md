# Proposal

## Why

AI Devkit v0.10.2 keeps Git metadata out of the shared Codex plugin, but an
existing marketplace can still point to the old repository root. In a reported
installation pinned to v0.10.0, Codex marked all seven hooks as modified and
`add-to-codex` would reuse that plugin without explaining how to migrate.

## What Changes

- Warn in the existing `add-to-codex` result when the selected marketplace
  supplies the entire catalog root as the AI Devkit plugin. Cover both reuse
  and installation from an already registered catalog.
- Explain how to replace the shared installation once, review its commands
  and verify that approval survives subsequent launches. Give a concrete
  example for a Git pin and retain the local catalog instructions.
- Keep project setup successful when the layout cannot be determined. Make
  uncertainty explicit and avoid treating a package version as evidence of
  the installed plugin or hook trust.

## Capabilities

### New Capabilities

None.

### Modified Capabilities

- `agent-development-workflow` gains a diagnostic for the selected Codex
  catalog layout during shared plugin setup.

## Impact

The affected areas are the Codex setup adapter, its CLI tests, the quick
start and the migration guide. Existing marketplace choices, project opt-in,
hook definitions and native approval controls stay intact. The diagnostic
runs only during explicit setup. Replacing the client plugin remains a
separate user action. No new dependency or change to Composer sync is needed.
