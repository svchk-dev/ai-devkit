---
name: devkit-openspec-push-changes
description: Use for an explicit request to publish completed OpenSpec work or an AI Devkit update delegated by devkit-update-to-actual-version. Follow the current project's verification and release policy.
license: MIT
metadata:
  author: svchk-dev
---

# Push OpenSpec changes

Use the release, verification and OpenSpec instructions of the project receiving
the push. Read its agent instructions and local adapter when present. Use its
maintained commands and installed tool versions.

## Select the authorized work

An explicit request to run this workflow authorizes syncing, archiving,
committing and pushing the intended work. Creating, inspecting or mentioning
the skill grants no permission. Honor any narrower request, including a
branch-only push. Follow the project's authorization rules for tags and
package publication. Deployment requires its own authorization.

When `devkit-update-to-actual-version` delegates an explicitly requested dependency
update with its verified diff or commit and intended remote branch, follow
[Publish a dependency update](#publish-a-dependency-update) before any
OpenSpec root or change lookup. That workflow ends with push and reporting.
It skips OpenSpec setup, selection, specification sync and archiving.

Inspect the branch, upstream, working tree and staged changes. Resolve the
OpenSpec root and store with the project's installed CLI. Select the named
change, the change established in the conversation, or the only active change.
Ask when the intended change or push target is ambiguous. Preserve changes
outside that scope. If the change is already archived, verify the existing
archive and continue with the remaining authorized work. When no change is
active, skip change-specific steps and verify any intended pending work under
the project policy. Report a no-op if the requested work is already current.

## Publish a dependency update

1. Inspect the intended remote ref and any tag or package state relevant to
   the project's release plan before changing a version or retrying a push.
   Report a verified no-op if all required publication is already complete.
   On a partial release, resume the remaining authorized steps using the same
   candidate and version. Compare the handed-off diff with the pre-update
   worktree and index. The scope covers the dependency, managed metadata and
   the consumer release changes required and authorized by local policy.
   Check the content of shared files such as `composer.json`, `composer.lock`
   and the changelog. A matching path alone does not authorize staging the
   whole file. Use an isolated candidate when the project's workflow and
   destination permit it. Preserve the original edits and staged state. If
   the diff cannot be isolated safely, leave publication pending and report
   the conflict.
2. Apply the project's required checks and review to the actual candidate.
   Follow the project's release procedure in its documented order, applying
   the next step's gate before each remote action. Reverify when versioning
   changes the candidate. An unsuccessful required check blocks publication.
3. Before each branch push, tag push or package publication, verify the exact
   candidate and compare its outgoing history with the current destination.
   If the action would include unrelated work or its destination is ambiguous,
   leave publication pending. For an ordinary branch push, use the verified
   candidate as the source of the explicit refspec and follow
   [Push and report](#push-and-report). On an ambiguous result, verify the
   affected remote ref or package before attempting another action.

## Sync, verify and archive

1. Inspect the selected change's status, tasks, implementation and actual
   evidence. Complete verification already in scope, including independent
   review when required. Missing implementation, failed checks or required
   unavailable evidence block the dependent stages. Keep release-verification
   tasks open until the project's release workflow supplies the evidence.
2. Apply the installed OpenSpec spec-sync workflow for the resolved root and
   store. Merge the selected deltas into the main specifications and verify
   the resulting requirements. Preserve unaffected requirements and examples.
   If there are no deltas, skip synchronization.
3. Follow the project's documented order for candidate checks, publication
   and archiving. Use its release procedure when package publication applies.
   That procedure determines versioning, tags and publication checks. For an
   ordinary branch push, run the applicable checks and archive before the
   final push. Archive only completed work with evidence using the installed
   OpenSpec archive workflow. Preserve metadata, fix links affected by the
   move and validate the resulting specifications and documentation.

## Push and report

Use the installed commit-message guidance when available. Stage and commit
only the authorized changes, honoring the project's commit and branch rules.
For an ordinary branch push, use an explicit branch refspec with
`--no-follow-tags` and verify the remote ref. If the push result is
ambiguous, inspect that ref before retrying. Resolve upstream divergence
through the project's normal non-destructive workflow.

Report the selected change, archive path or pending reason, checks actually
run, review outcome, pushed commit and any verified release identity. State
what remains when a dependent stage is blocked. For a dependency update,
report the toolkit version and verified source, consumer version when changed,
and the verified remote branch and commit.
