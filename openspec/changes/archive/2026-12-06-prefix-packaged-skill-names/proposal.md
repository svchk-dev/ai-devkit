# Proposal

## Why

The update and publication skills use generic names while the other packaged
skills use a `devkit-` prefix. The Codex picker also omits the AI Devkit name
from the update skill's custom label.

## What Changes

- **BREAKING** Rename the packaged update and publication skills to
  `devkit-update-to-actual-version` and `devkit-openspec-push-changes`, including
  their directories, invocation names and publication handoff.
- Use AI Devkit labels for the two skills in Codex and document the new names
  and catalog refresh.
- Identify OpenAI Codex as the intended agent client in the README opening.

## Capabilities

### New Capabilities

### Modified Capabilities

- `development-toolkit` — Change the published skill discovery and handoff names.

## Impact

The Composer package, Codex plugin manifest, Boost discovery checks and usage
guide change. The update and publication workflows keep their existing scope.
