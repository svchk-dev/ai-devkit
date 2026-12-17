# Design

## Context

See [the proposal](proposal.md). In the affected profile, the Git pin and
cached checkout both identified v0.10.0. Codex CLI 0.166.0-alpha.6 reported
the plugin as enabled with version `local`. Its local source path matched
the marketplace root. The cached plugin contained Git metadata and
`hooks/list` reported seven modified entries from that plugin. The hook
definitions matched those shipped in v0.10.2 byte for byte.

The archived `stabilize-codex-hook-trust` evidence records a change in trust
after editing only a cached reflog. That rehearsal used fresh app-server
processes. The precise file changes during a desktop restart remain
unobserved. [Codex hook review](https://learn.chatgpt.com/docs/hooks) binds
approval to the current hash and leaves approval to the user.

## Goals / Non-Goals

- Help users recognize and migrate a root catalog even when their project
  already uses a newer Composer release.
- Keep setup independent of hook execution. Unapproved hooks cannot deliver
  this warning reliably.
- Exclude automatic updates, edits to the Codex cache or trust settings,
  and checks on every session or ordinary project sync.

## Decisions

1. **Use Codex's selection.** In `adapters/codex/setup.mjs`, retain the
   enabled, installed `ai-devkit@svchk-dev` entry from the existing
   `plugin list` check, including the check after installation. Match it
   to the unique `svchk-dev` entry from `plugin marketplace list --json`.
   Reuse an applicable listing or request one after registration or on the
   enabled-plugin path. Compare the canonical absolute local source path
   with the canonical marketplace root and its `plugins/ai-devkit` child.
   Root equality identifies the legacy layout. The dedicated child needs
   no warning. Treat other paths, conflicting identities, inaccessible paths
   and incomplete metadata as unknown. Avoid prefix matching, cache path
   assumptions, parsing private config or inferring the layout from a tag.
2. **Keep the existing JSON contract.** Use the existing `next` string in
   both successful outcomes. For a root source, explain the risk of repeated
   `Modified` prompts, name v0.10.2 as the first separate distribution,
   and point to the replacement guide before review. For unknown layouts,
   suggest inspecting the source if prompts recur. Keep normal trust and
   fresh-session guidance in all cases. Preserve `plugin`, `pluginStatus`,
   `projectUpdated`, exit status and project opt-in. A separate command
   would require users to know there was a problem before looking for it.
3. **Isolate optional discovery.** Use the existing temporary working
   directory and client environment. Bound the extra read-only query.
   If it alone fails, report uncertainty without exposing client paths
   or raw errors. Keep existing failures fatal for required inventory,
   registration, installation, enabled-state checks and project validation.
   Only the user may choose a replacement shared across projects.

## Risks / Trade-offs

- A refreshed catalog can point to a dedicated directory while the cache
  still contains an older copy. → Describe the catalog only. The guide
  must verify the installed source and native hook status independently.
- A custom root catalog may contain no Git metadata. → Explain a possible
  cause and leave the choice of compatible installation to the user.
- CLI output varies by build. → Exercise incomplete inventory and keep
  desktop observations separate from CLI evidence.

## Migration Plan

The diagnostic needs no data migration. In the guide, ask users to save the
current source and pin or export path first. The tested CLI can omit the pin
from the marketplace listing. Check the marketplace ref in client settings
when needed. For a standard Git pin, document the existing replacement
sequence with a concrete fixed release, once per client.

```sh
codex plugin remove ai-devkit@svchk-dev
codex plugin marketplace remove svchk-dev
codex plugin marketplace add svchk-dev/ai-devkit --ref v0.10.2
codex plugin add ai-devkit@svchk-dev
```

For a local export, preserve the original path and select a corrected
export or run setup from a synchronized project locked to a fixed release
after explicit removal. Keep other settings and project selections intact.

Verify the separate source and installed payload. Review the commands in
Codex if prompted. Check all seven statuses after two full launches with
unchanged contents and saved approvals. If prompts recur, compare actual
hook sources, duplicate registrations and hashes before further approval.
To roll back, replace the catalog and plugin using the saved selection and
review the restored hooks. The original prompts may return.
