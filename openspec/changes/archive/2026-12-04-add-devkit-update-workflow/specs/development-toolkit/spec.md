# Spec Delta

## ADDED Requirements

### Requirement: Explicit update to the latest stable toolkit version

AI Devkit SHALL distribute the `update-to-actual-version` skill through Codex
and Boost. An explicit invocation in a consumer SHALL resolve the highest
official stable AI Devkit version, verify that Composer can install that exact
release and prepare a verified update using the consumer's own tooling.

#### Scenario: Adopt the latest stable release

- **WHEN** a consumer explicitly invokes the skill with an older version locked and the latest stable release can be installed
- **THEN** the workflow updates the root development dependency as needed and verifies that Composer locked and installed the exact official release
- **AND** the workflow synchronizes and verifies managed Devkit metadata, preserves local settings and reviews any necessary dependency changes

#### Scenario: Already current

- **WHEN** the latest stable release and managed metadata are already current and there is no pending update to publish
- **THEN** the workflow reports the current version without creating a commit, bumping the consumer version or pushing

#### Scenario: Latest release cannot be verified or installed

- **WHEN** the official version or source cannot be verified, the exact release is unavailable to Composer, or resolution, sync or required checks fail
- **THEN** the workflow reports the specific blocker and leaves the update unpublished
- **AND** retries retain pre-existing work and avoid silently selecting an older release or a prerelease

### Requirement: Scoped publication of a toolkit update

An explicit update invocation SHALL pass the verified dependency update to
`openspec-push-changes` with the update as the entire publication scope.
The publication skill SHALL honor the consumer's verification, versioning and
authorization rules and publish only work within that scope.

#### Scenario: Publish without a consumer specification change

- **WHEN** a verified update is ready to publish and the consumer has an unrelated active OpenSpec change or has no OpenSpec setup
- **THEN** publication checks, commits and pushes the update and any consumer version change required by its release policy
- **AND** the workflow leaves consumer OpenSpec initialization, change selection, sync and archiving outside this scope and verifies the resulting remote ref

#### Scenario: Respect other work on the branch

- **WHEN** the branch, index or working tree contains work outside the update's scope, including unrelated edits in a file the update needs to change
- **THEN** the workflow preserves that work and commits only the verified update content
- **AND** if the changes cannot be isolated safely, the intended push would include unrelated commits, or the destination is ambiguous, the workflow pauses publication and reports the reason

#### Scenario: Mention or inspect the skill

- **WHEN** a user mentions or inspects the skill without requesting its execution
- **THEN** the workflow leaves dependencies and remote refs untouched

## MODIFIED Requirements

### Requirement: Public distribution readiness

A public toolkit candidate SHALL have explicit licensing, recorded third-party
provenance and a reviewed publication file set. Credentials, private procedures,
proprietary implementation and agent state MUST be excluded. Public visibility
discussion MUST NOT itself trigger remote creation or publication. AI Devkit's
repository and release materials SHALL use project-neutral content and exclude
the identities of actual or planned consumer and companion projects.

#### Scenario: Assess a public candidate

- **WHEN** a release candidate is prepared for public distribution
- **THEN** its included files and history are checked for confidentiality and redistribution rights
- **AND** unresolved licensing or confidentiality findings prevent publication readiness

#### Scenario: Discuss public distribution

- **WHEN** public hosting or package distribution is discussed without an instruction to publish
- **THEN** work remains local and no remote repository, package registration or release is created

#### Scenario: Author or review repository content

- **WHEN** an author or reviewer uses context from a consumer or companion project
- **THEN** repository paths and content, including specs, archives, examples, fixtures, comments and metadata, use neutral equivalents for project names, package identifiers, namespaces, links and private details
- **AND** public commits and release text apply the same rule while preserving necessary upstream attribution and public dependency references
- **AND** authoring guidance and verification evidence describe the rule and any findings without reproducing protected identifiers
