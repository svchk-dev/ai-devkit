# Local verification

## Setup and migration

The original adapter failed both new warning assertions. The six existing
setup tests passed. After the change, `node --test tests/Node/codex-setup.test.mjs`
passed all 13 tests. This includes successful setup with inconclusive paths
or failed optional discovery and failure without new opt-in when required
operations fail.

On Linux, Codex CLI 0.166.0-alpha.6 used two disposable profiles, each with
a separate Git project. The working setup command ran against synthetic
Composer metadata pointing to this checkout. A disposable Git URL rewrite
served the actual local tags v0.10.0 (`274dea0`) and v0.10.2 (`c56c70a`).
The local catalogs were index exports of those tags.

| Selection | Initial setup | After replacement | After rollback |
| --- | --- | --- | --- |
| Git pin | Reused v0.10.0 with warning | Reused v0.10.2 with normal guidance | Reused v0.10.0 with warning |
| Local export | Installed from the registered root with warning | Reused the dedicated source with normal guidance | Reused the original export with warning |

Both inventories reported plugin version `local`. The Git listing omitted
the ref, which was recovered from the test client's marketplace settings.
Removal and registration followed the [guide](../../../../docs/usage.md#replace-an-older-codex-plugin).
For both replacements the source resolved to `plugins/ai-devkit` under the
catalog. All 15 installed files matched that subtree by path and SHA-256,
with no Git directory. Rollback restored the saved registration and original
source. The project trust setting, an unrelated client preference and the
opted-in `.devkit` survived both transitions. `sync --check` passed at each
setup. Both profiles were then switched back to v0.10.2 for hook checks.

## Native hook inventory

Each `hooks/list` used a fresh Codex CLI 0.166.0-alpha.6 app-server process.
All seven enabled entries came from the installed `ai-devkit@svchk-dev`
plugin's `adapters/codex/plugin-hooks.json`. Each listed a Node command
pointing to that installation's `adapters/codex/plugin.mjs`. After reviewing
the commands, entry point and payload, the rehearsal saved the seven reviewed
hashes via `config/value/write` in the disposable profiles only.

Both profiles returned the same states for SessionStart, UserPromptSubmit,
PreToolUse, PostToolUse, SubagentStop, Stop and Interrupt.

| Inventory | Git profile | Export profile |
| --- | --- | --- |
| Before review | 7 untrusted | 7 untrusted |
| After review | 7 trusted | 7 trusted |
| Unchanged launch 1 | 7 trusted | 7 trusted |
| Unchanged launch 2 | 7 trusted | 7 trusted |
| After another setup | 7 trusted | 7 trusted |
| Changed fixture command | 7 modified | 7 modified |

The hashes stayed identical across unchanged launches. Setup preserved each
client configuration byte for byte. Reinstalling from a fixture export with
only the SessionStart command changed to `node --version` changed all seven
hashes and required fresh review. No approval was granted for that fixture.

## Desktop coverage

Full desktop relaunches were unavailable in this environment. Whether the
desktop app repeats prompts after two unchanged launches remains unverified.
The CLI results cover native inventory and trust status only.

## Repository checks

The first full run failed one workflow test because its review preparation
lacked a current documentation check. That case passed in isolation and on
the next full run. The cause was not established. A separate regression test
confirmed that resolving a path alone could misclassify an unreadable root.
Setup now checks directory access. The setup tests and both native rehearsals
passed again after the correction.

`make check` passed with Pint, PHPStan, 13 PHP tests (41 assertions), 123
Node tests, 103 Markdown files and strict validation of both specifications
and this change. `make agent-conventions` reported no diagnostics or errors.

The initial `make test-consumer` run stopped before the first application
installed. Composer blocked the fixture pins for Laravel Framework 13.44.1
and Pint 1.32.1 on security advisories. Release preparation updated only
the disposable consumers to Laravel and Illuminate Support 13.48.0 and
Pint 1.33.0. Advisory blocking stayed enabled. The full suite then passed
for both application layouts and the Testbench package, including updates,
saved-lock restoration, removal and runtime-only installation.

In a separate minimal project, Composer installed the locally built fixture
ZIP as a development dependency. The installed `vendor/bin/devkit.mjs`
warned on installation from the old export and gave normal guidance on
installation and reuse from the corrected export. `sync --check` passed and
the opted-in adapter stayed byte-identical. Delaying only the optional
marketplace query by 30 seconds returned unknown guidance after about five
seconds, with exit status zero and no private path or client error.

Independent review of the implementation, tests, documentation and
verification found no issues requiring changes.
