# Design

## Context

The coding standard already covers collaborator names, concrete variable names
and class responsibilities. Independent review guidance already asks reviewers
to check naming. The Codex completion path already requires a passing review
bound to the current change and verification evidence.

## Goals / Non-Goals

Give authors and independent reviewers the same criteria for new and renamed
identifiers in maintained code. Apply those criteria within the owned diff and
honor vocabulary, framework contracts and documented exceptions that apply to
that code.

## Decisions

1. Make `standards/coding.md` the source for the naming rule. Read names at their
   use sites. Classes name responsibilities, variables name the values they hold
   and methods name the action they perform or the condition they test. Prefer an
   established term for the same concept. Use familiar predicate forms such as
   `is`, `has` and `can` when they express the condition accurately. Use `try` when
   callers can observe that an attempted operation did not complete as intended.
2. Point the Codex reviewer template and the distributed `devkit-review` skill to
   that rule. Require the reviewer to connect the mismatch to the implementation
   and a relevant use, cite the declaration or call site and suggest a minimal
   fix. Record confirmed violations in the existing structured review result
   with a `changes required` verdict. The `Stop` hook uses that verdict and the
   existing freshness checks to decide whether the review requirement is met.
3. Verify both parts of the path. Use a project-neutral PHP example to exercise
   the review criteria and a scoped workflow regression to exercise completion
   with a confirmed finding and then a fresh passing review. In the regression,
   supply a current checkpoint to isolate the hook's review requirement. In a
   trusted Codex session, exercise the public checkpoint command and observe the
   subsequent `Stop` outcome.

## Risks / Trade-offs

- Review judgments can vary. Require evidence of a specific mismatch and treat
  equally clear names as acceptable.
- A name can be misleading in one context and precise in another. The existing
  PHPStan rules cover mechanically verifiable conventions. The independent
  reviewer can use method behavior and caller context to judge the meaning.
- Native verification depends on client trust and observed lifecycle events.
  Record actual client coverage separately from workflow regression results.
