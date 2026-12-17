# Installation, updates and recovery

## Select a source

The package identity is svchk-dev/ai-devkit. Select an immutable release for
tracked integrations so any checkout can install the same version. For local
evaluation, a Composer path repository or isolated versioned artifact can
exercise the integration before selecting a release.

Install the selected toolkit directly in the consumer's root require-dev.
Select compatible ecosystem tools explicitly: PHPStan is an execution dependency
of the toolkit; Pint, Deptrac, optional Larastan/Boost, and a package's Testbench
host remain project decisions. See [development](development.md) for tested pins.
Filament and OpenSpec are not prerequisites unless their profiles are selected.

From the project root, run:

```sh
composer require --dev svchk-dev/ai-devkit
vendor/bin/devkit.mjs sync
vendor/bin/devkit.mjs doctor
```

Commit `.devkit` with the Composer manifest and lock. The file is JSON and
holds both project settings and a `toolkit` section maintained by sync.
Use the executable Composer proxy directly. Composer installs the dependency;
the explicit sync command prepares its project settings. See the
[Composer script lifecycle](https://getcomposer.org/doc/articles/scripts.md)
and [adapter guide](adapter.md).

## Enable Codex hooks

After syncing `.devkit` at the Git repository root, run:

```sh
vendor/bin/devkit.mjs add-to-codex
```

Keep `codex` and Git on PATH and keep the Codex profile outside the project
checkout. Setup uses a temporary directory outside both the project and any Git
checkout. If the default path is unsuitable, set `TMPDIR` to an existing
directory in that scope.

The command reuses the configured marketplace and an enabled plugin. On first
setup it verifies the published Git tag against the project's Composer lock and
registers an exported catalog in the local Codex configuration. It then adds
`codex` to the project's `.devkit`. After an installation error, correct the
reported problem and rerun the command.

Trust the repository in Codex and review and approve the plugin hooks under
**Settings → Hooks** in the desktop app or `/hooks` in the CLI. Start a new
session after approving them. The plugin dispatches to the version in the
current project's Composer lock.

Run `node vendor/svchk-dev/ai-devkit/agent-runtime/compatibility.mjs --inventory`
in the project to inspect native activation. When migrating existing project
hooks, disable their duplicate definitions after checking the shared plugin's
trust and behavior. Repeat the actual lifecycle rehearsal when the executing
toolkit or hook definitions change.

A separate `project_reviewer` role can be installed once at user scope from
the [reviewer template](../adapters/codex/project_reviewer.toml), or the project
can supply its own role when its review contract requires one.

### Manual setup

For a release without `add-to-codex` or an explicitly selected local catalog,
add the AI Devkit marketplace and plugin once per Codex installation. Select a
published Git tag containing the plugin and substitute it for `TAG` below.
For a local catalog, pass its path to marketplace add.

```sh
codex plugin marketplace add svchk-dev/ai-devkit --ref TAG
codex plugin add ai-devkit@svchk-dev
```

Add `codex` to `.devkit` profiles, rerun `vendor/bin/devkit.mjs sync`, and
complete the trust and verification steps above.

### Replace an older Codex plugin

`add-to-codex` checks the selected catalog on both installation and reuse.
A marketplace root warning in `next` means that the catalog supplies its
entire root as the plugin. Changes to Git metadata in that copy can make
all seven hooks appear **Modified** again. v0.10.2 was the first release
to supply only `plugins/ai-devkit`. If setup cannot determine the layout,
it still succeeds. Check the source manually if prompts recur.

The plugin is shared across projects. Neither sync nor repeating setup
replaces a registered catalog. Before changing it, save the current
selection for rollback using both inventories.

```sh
codex plugin marketplace list --json
codex plugin list --marketplace svchk-dev --json
```

Compare the `svchk-dev` marketplace `root` with the installed, enabled
`ai-devkit@svchk-dev` entry's local `source.path`. Resolve links before
comparing. Equal paths indicate a root installation. The dedicated source
is `plugins/ai-devkit` under that root. If the paths are missing or point
elsewhere, inspect the catalog with its owner before replacing it.
The plugin version can read `local` for either layout.

Save the Git URL and ref or the persistent local export path. If the
marketplace listing omits the Git ref, look up `ref` under
`[marketplaces.svchk-dev]` in the active Codex profile's `config.toml`
(`$CODEX_HOME`, normally `~/.codex`). The project's Composer lock can
select a different version. Keep the original export available for rollback.

For a Git pin such as `v0.10.0`, run this replacement once per client.

```sh
codex plugin remove ai-devkit@svchk-dev
codex plugin marketplace remove svchk-dev
codex plugin marketplace add svchk-dev/ai-devkit --ref v0.10.2
codex plugin add ai-devkit@svchk-dev --json
```

For a local export, use just the two removal commands above. Then run
`codex plugin marketplace add "$NEW_EXPORT"` with the path to the corrected
catalog root and `codex plugin add ai-devkit@svchk-dev --json`. Alternatively,
after removal, run `vendor/bin/devkit.mjs sync` and
`vendor/bin/devkit.mjs add-to-codex` in a project locked to a release with
the dedicated directory. This creates a verified export. Keep existing
project opt-ins.

Repeat both inventories and confirm the dedicated source. Compare the
installed files at `installedPath` from `plugin add --json` or the plugin
location shown in the hook details with that source. A refreshed catalog
can still have a stale cached copy. The installation should contain the
plugin files only, without the checkout's `.git` directory.

Review all seven commands in **Settings → Hooks** or `/hooks` and approve
them if appropriate. Start a fresh session. Fully quit and relaunch Codex
twice, checking the hook sources and trust states after each launch. With
unchanged contents and saved approvals all seven should stay trusted. If
prompts recur, compare the hashes in the [activation inventory](#enable-codex-hooks)
and check for duplicate user or project hooks before approving anything
again. [Codex hook review](https://learn.chatgpt.com/docs/hooks#review-and-trust-hooks)
applies to the current hash. A real change can require fresh approval.

To roll back, repeat the two removal commands, add the saved Git source with
its original `--ref` or run `codex plugin marketplace add "$OLD_EXPORT"`
with the saved path, then run `codex plugin add ai-devkit@svchk-dev --json`.
Review the restored hooks. Older layouts can bring back the repeated prompts.

## Publish OpenSpec changes

Select `ai-devkit:devkit-openspec-push-changes` in the Codex skill picker and name
the change to publish. Consumers using Boost can discover the same package skill
as `devkit-openspec-push-changes`. The skill follows the project's OpenSpec
commands, required checks and release policy. A request to publish the selected
work authorizes that push. Mentioning or inspecting the skill preserves
read-only behavior.

### Refresh the Codex catalog

When a catalog predates a skill or its current name, follow
[Replace an older Codex plugin](#replace-an-older-codex-plugin). The updated
client plugin supplies the skill to projects that use it.

### Migrate renamed skills

Earlier releases use `openspec-push-changes` and `update-to-actual-version`.
For Boost projects, use the [manual version workflow](#update-or-restore-a-selected-version)
for the first upgrade. A Boost refresh during a Composer update can remove the
old publication skill while the old update workflow still needs it.

After upgrading, refresh the Codex catalog or rerun your Boost update workflow,
then update saved invocations to the `devkit-` names.

## Update or restore a selected version

For a one-command update and push, invoke `$ai-devkit:devkit-update-to-actual-version`
from the consumer in Codex or `devkit-update-to-actual-version` through Boost. The
skill verifies the latest stable AI Devkit release against Composer, updates
the dependency and refreshes the project's Devkit metadata. It delegates to
`devkit-openspec-push-changes` for the project's checks, any consumer version
change required by local policy, and publication of the scoped update. It works
in projects with or without OpenSpec and skips OpenSpec change operations.

To update to a version you selected manually, follow these steps.

1. Review the target version's change and select it in require-dev.
2. Resolve and install it with the project's Composer command.
3. Run `vendor/bin/devkit.mjs sync` and then
   `vendor/bin/devkit.mjs sync --check`. Review the lock and toolkit metadata
   diff and run affected checks.

For recovery, restore the saved Composer manifest and lock, install from the
lock and rerun sync. Shared guidance and tools follow the installed version.
Sync preserves explicit local settings. Review and reapply changed hook
definitions through the client's supported configuration and trust workflow.

## Migrate a legacy snapshot

Install the newer toolkit and save the legacy adapter, ownership manifest and
managed resources together. With the legacy `devkit.json` still in place,
run `vendor/bin/devkit.mjs remove` to remove unchanged owned output. Move
any remaining local files out of the old `.devkit/` directory and remove the
empty directory before creating the file at the same path.

Rename `devkit.json` to `.devkit` and remove its `resourceDirectory` setting.
Keep `quality` overrides in `.devkit`. Update callers of snapshots to use the
installed executable and resources or consumer-owned configurations.
Preserve local exceptions, trusted-client settings and application data.

To return to a version that predates single-file support, restore its saved
Composer lock and manifest together with the legacy devkit.json and matching
managed directory and ownership manifest.

Legacy projects can continue to sync their existing layout with the new toolkit.
The legacy command reports conflicting ownership or edited files before
replacement and retains previous resources on a failed staged update.

## Remove the integration

Remove the `codex` profile to opt the repository out of the shared hooks. Disable
any remaining consumer-owned hooks and remove references to the toolkit from
project commands. Review and remove `.devkit`, then remove the Composer
development dependency. For a legacy snapshot, run the
toolkit's `remove` command before removing the dependency. Preserve any local
additions or task evidence still needed by the project.

## Recover agent state

Use the agent CLI's read-only status operation first. A valid pending task cannot
be reset to erase findings. Explicit recover quarantines malformed state and
starts incomplete, requiring registration, fresh checks and review. Supply the
actual session id from client context; never manufacture lifecycle events,
coverage, reviewer completion or passed receipts.

The CLI is node vendor/svchk-dev/ai-devkit/agent-runtime/cli.mjs with status,
start, scope, check, review, checkpoint and recover operations. Every operation
requires --session. See the adapter's declared checks and local policy before
executing a mutating operation.

Use the prepared request's task name when launching a reviewer. Codex Desktop
can identify the reviewer by the matching child task it returns when it omits
the role. The child still needs to finish and supply the matching review result.

An explicit progress, waiting or incomplete checkpoint leaves the task pending.
Later turns can inspect unchanged work without another completion warning.
Record a new checkpoint after changing verification evidence or repository inputs,
and always provide current checks and review when completing a change.

## Publication prerequisites

Maintainers follow the [AI Devkit release policy](releases.md) for version
selection, authorization, public-source review and exact-candidate verification.
The policy governs this repository. Consumers own their release procedures.
