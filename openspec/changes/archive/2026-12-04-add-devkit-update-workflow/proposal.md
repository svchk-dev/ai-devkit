# Proposal

## Why

Consumers repeat the same release lookup, dependency update and publication
steps each time they adopt a new AI Devkit release. AI Devkit's public source
also needs a repository-wide rule that keeps adopter and companion project
identities in their own repositories.

## What Changes

- Publish **Update to actual version** as `update-to-actual-version` through
  the existing Codex and Boost skill channels. An explicit invocation updates
  the current consumer to the latest stable AI Devkit release and delegates
  publication to `openspec-push-changes`.
- Give the publication skill an explicit dependency-update scope. It covers
  the dependency, its managed metadata and any consumer version changes
  required by local release policy. OpenSpec initialization, specification
  changes and unrelated work stay outside that scope.
- Require project-neutral content throughout AI Devkit's public repository and
  release materials. Apply the rule to authoring and candidate review without
  recording the identities it protects.

## Capabilities

### New Capabilities

### Modified Capabilities

- `development-toolkit` — Add a consumer update and publication workflow and
  extend public distribution requirements to consumer and companion project
  identities across the repository.

## Impact

The change affects packaged skills, Codex discovery, Boost acceptance, usage
documentation, repository instructions, shared rule ownership and release
review. Consumers use their existing Composer and verification commands. An
existing Codex installation pinned to an earlier catalog needs a one-time
plugin refresh to discover the new skill.
