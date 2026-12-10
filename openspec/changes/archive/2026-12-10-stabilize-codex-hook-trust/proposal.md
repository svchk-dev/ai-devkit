## Why

The marketplace installs the repository root. In a reported Git installation,
changing only the checkout reflog made Codex mark all seven approved hooks as
modified on the next session, causing repeated approval prompts.

## What Changes

- Publish a self-contained plugin from a dedicated marketplace subdirectory.
  Keep checkout metadata and unrelated repository files outside the installation.
  Include the plugin files in both Composer installation methods so one
  synchronized project adapter works with either method for the same lock.
- Preserve the plugin identity, seven lifecycle hooks, both shared skills and
  dispatch to each trusted project's verified Composer selection.
- Test approval retention across sessions and equivalent reinstalls, and verify
  that an actual hook change still requires review.
- Document explicit migration for existing installations, including pinned
  catalogs and the possible one-time review of the repackaged hooks.

## Capabilities

### New Capabilities

None.

### Modified Capabilities

- `agent-development-workflow` gains a packaging requirement for stable Codex
  hook approval when only the surrounding checkout changes.

## Impact

The shared marketplace, plugin distribution, packaging checks and setup guide
change together. Composer and Boost keep their public paths. Existing clients
need to select the updated distribution explicitly. Changing native trust
policy, automatically replacing user catalogs and changing project workflow
rules are out of scope.
