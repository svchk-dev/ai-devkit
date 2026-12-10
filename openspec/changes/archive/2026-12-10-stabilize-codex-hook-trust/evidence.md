# Local verification

Codex CLI 0.166.0-alpha.6, Linux, disposable client homes and repositories.
The client checks use fresh native app-server processes. For test approvals,
review the fixture commands and submit the seven hashes from `hooks/list`
through `config/value/write` in the disposable home only. The distributed
toolkit never writes approvals. Desktop UI coverage remains unverified.

## Original layout

Installing the root of a local Git clone copied its Git directory into the
plugin cache. All seven entries went from untrusted to trusted after approval.
Appending one line to the cached checkout's Git HEAD reflog alone changed all
seven to modified on the next inventory.

## Isolated distribution

A disposable Git tag selected the working implementation through a local Git
URL rewrite. The normal Git marketplace commands and first-time
`add-to-codex` (verified index export) each installed exactly the 15 files in
the plugin subtree, with no Git metadata. Native skill inventory listed
`devkit-openspec-push-changes` and `devkit-update-to-actual-version` under
the plugin. Both installations retained seven trusted hooks across two fresh
inventories and removal followed by reinstallation with approvals retained.
The Git case also refreshed the pinned marketplace after a reflog edit.
The export case added an unrelated file at the catalog root.

On each path the native app-server reported completed SessionStart and
UserPromptSubmit runs in a disposable inactive workspace. The test stopped
at prompt submission with a loopback model endpoint. No model response was
required. A separate local catalog changed SessionStart to write a marker.
All seven hooks became modified. A fresh turn passed prompt submission without
creating the marker. After explicit fixture approval the next turn created it.

The synthetic version and repository are local test fixtures. No public
release or desktop interaction was tested.

## Dispatch and migration

The installed entry point returned SessionStart context for trusted projects
using both implementation locks and the earlier v0.10.1 source lock. Node
tests also exercised inactive profiles, refused user trust and stale selection
through a copy of the shipped plugin. Both pinned Git and local export
rehearsals confirmed that setup reused the old selection until explicit
removal. Replacing it installed the new subtree, and restoring the prior tag
or export restored the old layout.

The local consumer suite (`make test-consumer`) passed, including Boost
discovery, application and package fixtures, update and recovery.

## Resolved review finding

The initial `make check` passed (13 PHP tests and 115 Node tests). Independent
review identified a gap in the initial separate sync checks. At the same locked
version and reference, copying the source installation's synchronized adapter
to the archive installation made `sync --check` fail. Comparing identity
inputs isolated the difference to the 15 plugin files excluded from archives.

The final layout includes the plugin in both distributions. In the pinned PHP
image, two Composer installations used byte-identical locks. One installed
the Git checkout and one installed the ZIP produced by Git archive. Copying
the synchronized source adapter unchanged into the ZIP project now passed
`sync --check`. The plugin returned SessionStart context for both and for
v0.10.1. Boost 2.10.3 discovered each shared workflow once per installation.
The Node regression test shares an adapter across a checkout and Git archive.
The consumer suite checks the Composer archive against the plugin source
and passed again after the correction.

## Final checks

A run overlapping consumer verification failed three workflow receipt tests.
The exact cause was not isolated. A separate full `make check` then passed
without changes to executable code, including formatting, analysis, 13 PHP
tests, 116 Node tests, documentation and strict OpenSpec validation.
Independent follow-up review confirmed the shared adapter fix and reported
no further material findings.
