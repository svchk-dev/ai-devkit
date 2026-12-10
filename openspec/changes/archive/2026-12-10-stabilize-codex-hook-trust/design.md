## Context

The shared integration owns this fix because the same client plugin serves
multiple projects. The marketplace currently selects `./`. A reported
reproduction changed only `.git/logs/HEAD` and saw all seven hooks marked
`Modified`. Treat that as a regression case to verify on a named client build.
The [Codex hook documentation](https://developers.openai.com/codex/hooks)
describes native review. The design assumes no particular hashing algorithm.

Manual Git registration can expose checkout metadata. First-time
`add-to-codex` already verifies a tag against the lock and exports tracked files
with `git checkout-index`. Both paths select the entire catalog today.

## Goals / Non-Goals

Keep equivalent installs stable and test native review directly. Preserve
project isolation and existing setup semantics. Changes to bundled content
may legitimately trigger review. No global trust settings or local cache
patches are part of this solution.

## Decisions

1. Set the existing marketplace entry's source path to
   `./plugins/ai-devkit`, following the
   [plugin packaging guide](https://developers.openai.com/plugins/build/plugins).
   Move the root plugin manifest there. Keep the marketplace at
   `.agents/plugins/marketplace.json` and preserve its identifiers and policy.
   Deleting Git metadata from a live checkout could damage updates and would
   leave unrelated files within the plugin.
2. Commit a reproducible payload so both a Git tag and its index export work
   without a build at install time. Retain the current relative layout inside
   the plugin for the hook definitions, Node entry point, native client,
   required runtime modules, both complete skill directories and required
   notices. Generate copies from an explicit input list, without links, local
   paths, timestamps or revision stamps. Check for missing, stale and extra
   files in the normal test gate. Keep editable runtime and Boost resources
   at their current paths. Include the derived plugin tree in both Git
   and Composer archives. Existing clients hash these files when checking a
   project's committed adapter. The small archive size increase keeps the
   identity stable across source and dist installs of the same lock. The
   marketplace registration stays outside Composer archives.
3. Exercise the installed entry point in isolation. Share event filtering through
   a small runtime module so the plugin can filter events without bundling
   the project dispatcher. Preserve the existing trust, containment, lock, installation
   and source identity checks before loading project code. Only the verified
   project dispatcher may supply project workflow behavior. Keep the Composer
   hook reference in synchronized adapters valid.

## Risks / Trade-offs

- Tracked copies can drift. Compare a clean regeneration with the committed
  payload and test skill discovery, including supporting files and unique names.
- A client may change approval semantics or retain stale cached files. Compare
  installed trees and actual hook states in an isolated client home. Record the
  client version and distinguish untested clients. Investigate any repeat prompt
  before claiming success. File equality alone cannot establish approval.
- A shared installation can serve older locked projects. Exercise a compatible
  earlier lock alongside the current fixture and document any compatibility limit.

## Migration Plan

Record the current catalog location and pin. For an existing installation,
explicitly select a release containing the new path or its verified local
export and reinstall the shared plugin using supported client commands.
Document tested steps for both paths. Sync alone leaves the client unchanged,
and setup reuses an enabled plugin or registered catalog. Review the new hooks
once if prompted, then check a fresh session and a second launch. Preserve
unrelated client settings and project opt-ins. To roll back, restore the prior
catalog selection and reinstall its plugin, reviewing again if needed. The
older layout may reproduce the original prompts.
