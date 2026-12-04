# Tasks

## 1. Add dependency-update publication scope

- [x] 1.1 Extend `openspec-push-changes` to accept a dependency update before
  OpenSpec resolution. In disposable repositories with a local remote, verify
  publication with an unrelated active change and with no OpenSpec setup.
  Verify that a normal named OpenSpec publication still selects its change.
- [x] 1.2 Verify that unrelated work is preserved, including changes staged
  in the same Composer or release files. Rehearse stopping when edits cannot
  be isolated safely or an outgoing unrelated commit would cause a mixed push.
  Verify an ambiguous push against the remote before retrying. Exercise a
  consumer that requires a version bump and one that permits a branch push only.

## 2. Ship the update skill

- [x] 2.1 Add `update-to-actual-version` using the official stable tag and exact
  Composer source, the consumer's toolchain and the scoped publication handoff.
  Rehearse an update with a constraint change, an already-current no-op,
  resume of a pending update, and an unavailable or incompatible release.
  Verify that failed required checks prevent publication.
- [x] 2.2 Register the skill in the Codex plugin and add it to the existing
  Boost discovery acceptance assertion. Verify both skills in an exported
  catalog and in a fresh Codex session. Run `make test-consumer` to check the
  Composer package and Boost discovery.
- [x] 2.3 Document the one-command update, included publication scope, and
  one-time client refresh in `docs/usage.md`. Record the package addition under
  `Unreleased` according to the AI Devkit release policy and verify the
  documented commands against the rehearsed workflows.

## 3. Apply the public-source rule

- [x] 3.1 Add the project-neutral content rule to `AGENTS.md` and
  `standards/rule-ownership.md` and reference it in `docs/releases.md`.
  Verify that authoring and candidate review cover the entire repository,
  public Git and release text, and retain upstream attribution.
- [x] 3.2 Review repository paths, content, candidate history and the package
  export for adopter and companion project identifiers. Replace confirmed
  references in editable source with neutral equivalents and describe any
  history finding without reproducing it in repository text.

## 4. Verify the integrated change

- [x] 4.1 Run `make check` and relate its results and the consumer and client
  rehearsal evidence to the specification scenarios. Obtain a separate
  read-only review of the final scoped changes and actual verification.
