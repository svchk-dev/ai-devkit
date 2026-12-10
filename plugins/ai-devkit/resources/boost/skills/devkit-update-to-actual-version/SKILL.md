---
name: devkit-update-to-actual-version
description: Update the current project's AI Devkit development dependency to the latest stable release and publish the scoped update through devkit-openspec-push-changes when explicitly requested.
license: MIT
metadata:
  author: svchk-dev
---

# Update to actual version

An explicit request to run this skill authorizes committing and pushing this
project's verified AI Devkit update. Honor the project's authorization rules
for tags and package publication. Mentioning or inspecting the skill grants
no permission to update or push.

## Select the release

Read the project's agent instructions, adapter, Composer manifest and lock,
verification rules and release policy. Confirm `svchk-dev/ai-devkit` is a
direct `require-dev` dependency. Inspect the intended remote branch, outgoing
commits, worktree and index before editing. Record the pre-update state of
files the update may change so its diff can be isolated. Use an isolated
candidate if needed and allowed by the project. Pause if the intended
destination or ownership of changes in the same files is ambiguous.

Query the [official GitHub repository](https://github.com/svchk-dev/ai-devkit)
at invocation time. Compare annotated `vMAJOR.MINOR.PATCH` tags numerically
and record the highest stable tag and its peeled commit. For example, use
`git ls-remote --tags --sort=version:refname https://github.com/svchk-dev/ai-devkit.git`
and consider only exact stable tag names with a matching `^{}` ref. Read the
release notes when available. Confirm the consumer's Composer repositories
offer the exact version from that official source and commit, for example
with `composer show --all --format=json svchk-dev/ai-devkit VERSION`. Report
a blocker when the latest release is unavailable, has a different source, or
cannot be installed. Preserve an installation that is ahead of the latest
verified release.

## Prepare the update

Use the project's maintained Composer command. Keep the existing root
constraint if it admits the exact target. Otherwise change only its AI Devkit
constraint using the project's version policy and style. When the lock needs
to change, resolve the exact version with a partial update, for example
`composer update svchk-dev/ai-devkit:VERSION` with `VERSION` replaced by the
verified release. Use the narrower dependency selection first and expand only
to dependencies required by the solver. If the lock already matches and only
the installation needs repair, install from the lock. Preserve platform
requirements, advisory checks and the project's other dependency policies.
Verify the package's version and official source commit in `composer.lock`
and the installed Composer metadata.

Run `vendor/bin/devkit.mjs sync` and `vendor/bin/devkit.mjs sync --check` using
the project's toolchain. Verify that the diff contains only the toolkit
update, required dependency changes and owned metadata. Preserve local
settings. If the release, installation and metadata were already current,
compare the verified update with the destination branch and any authorized
tag or package release required by project policy. Resume a partial release
through the publication skill. When no update is pending, report the current
version without a commit, version bump or push.

After a failed or interrupted update, inspect what changed before retrying.
Follow the project's saved-lock recovery procedure when restoration is
needed, restoring only changes owned by this invocation. Report an unresolved
failure and keep the candidate local.

## Publish the update

Read and follow the bundled `devkit-openspec-push-changes` skill from the same
plugin or package. Explicitly select its dependency-update workflow and pass the
verified diff or commit, the target toolkit tag and commit, and the intended
remote branch. This scope skips OpenSpec setup, change selection, sync and
archiving. Let the publication workflow apply the project's required checks,
consumer version changes and Git publication rules. If the handoff or required
checks fail, leave publication pending and report the blocker.
