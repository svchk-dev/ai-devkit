# Design

## Context

Boost discovers third-party package skills under `resources/boost/skills`.
The Codex plugin currently points directly at `openspec-push-changes`. The
publication skill normally resolves an OpenSpec root and selects a change,
including the only active change when none is named. A dependency update needs
to enter that workflow with its own explicit scope before change selection.

## Goals / Non-Goals

**Goals:** Use a single source for each shared skill, the consumer's installed
toolchain for its update, and the existing publication workflow for its push.
Make the public-source rule visible at authoring time and part of release
review.

**Non-Goals:** Automatic background updates, consumer OpenSpec setup, wholesale
Composer updates, and changes to client trust or global configuration during a
dependency update.

## Decisions

### Ship the workflow as a package skill

Store the canonical instructions in
`resources/boost/skills/update-to-actual-version/SKILL.md`, with the name
`update-to-actual-version` and the title **Update to actual version**. Expose it
alongside `openspec-push-changes` through `.codex-plugin/plugin.json` using the
supported manifest layout. Keep both skills in the exported package and use
the existing Boost discovery. A skill can use each project's maintained
commands and release policy. A new CLI command would still need a separate
agent workflow to interpret those policies and delegate publication.

### Resolve an exact, installable release

- Read the current consumer's instructions, adapter, Composer manifest and lock
  and inspect its Git status and intended remote branch before editing. The
  Composer package must already be a direct root development dependency.
- Resolve the latest stable annotated `vMAJOR.MINOR.PATCH` tag from the official
  public AI Devkit repository using numeric version ordering. The GitHub
  release listing provides release notes when available. The canonical remote
  tag and its peeled commit establish the source identity, since the project
  publishes Composer versions from tags.
- Check that the consumer's Composer repositories offer that exact version
  and source. Preserve the root constraint if it admits the target. If it
  excludes the target, update it in the style required by the consumer and
  resolve the exact release. Limit the update to AI Devkit and dependencies
  that must change. Verify the locked and installed versions and source against
  the selected tag. Keep existing platform and advisory checks enabled.
- Run `vendor/bin/devkit.mjs sync` and `vendor/bin/devkit.mjs sync --check`
  through the project's toolchain. Inspect dependency and managed metadata
  changes and identify the pending update to publish. If the local state is
  ahead of the verified release or the release is unavailable, report that
  state without downgrading or silently falling back.

### Pass a dependency-update scope into publication

Pass an explicit instruction to `openspec-push-changes` that names the
dependency update, its verified diff or commit, and the intended branch. Use
the matching skill from the active plugin or installed package. This mode
treats the update as the unit of publication before any OpenSpec root or
change lookup. A normal OpenSpec publication continues through the existing
selection, sync and archive path.

Read the consumer's release policy to determine whether the update needs its
own manifest version, changelog or tag. An explicit invocation provides
authorization for the scoped commit and push. Tag and package publication
follow the receiving project's authorization rules. Projects with branch-only
publication use the existing explicit refspec, `--no-follow-tags` and remote
ref verification. Review both the staged content and the commits that would
become reachable on the destination before sending it. If the intended ref
would carry unrelated commits, use an isolated candidate only when the
project's workflow and intended destination permit it. Otherwise leave the
push pending. Verify the intended content within shared paths such as
`composer.json`, `composer.lock` and a changelog. When pre-existing edits in
those files cannot be safely isolated from the update, preserve the edits and
leave publication pending. A retry verifies the intended update and remote
state before deciding whether it still needs to publish.

### Put public-source guidance with its canonical owner

Record the repository rule in `AGENTS.md` and place its shared boundary in
`standards/rule-ownership.md`. Reference it from the public candidate checks in
`docs/releases.md`. The rule applies to the whole AI Devkit repository,
including files omitted from Composer archives, and to associated public Git
and release text. Necessary public dependencies and upstream attributions keep
their established names.

Review repository paths, text, metadata and outgoing history as well as export
contents. Use project-neutral review prompts and evidence. Keep any private
search inputs in the local review context and prefer reporting sanitized
locations or categories. A committed list of protected identifiers would
itself disclose them.

## Risks / Trade-offs

- A Git tag may reach GitHub before Composer can install it. Report the exact
  missing target and let the same invocation retry later.
- Composer or verification may fail after local edits. Use the existing
  saved-lock recovery procedure for changes the invocation owns when restoration
  is needed, and preserve pre-existing edits. Review an interrupted update
  before resuming publication.
- A package update can leave the globally installed Codex catalog on an older
  release. Document the one-time supported refresh and verify actual skill
  discovery in a fresh session. Boost consumers use their existing skill
  refresh workflow.
