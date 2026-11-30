# Design

## Context

The scoped convention command runs PHPStan with only selected checks. Codex
already requires a current convention result when the consumer selects that
check for completion. Its independent reviewer reads the coding standard.

## Decisions

- Document the value-provider and guard convention in `standards/coding.md`.
  Use PHP 8.5's `#[\NoDiscard]` to declare a required result explicitly.
- Enable PHPStan's instance and static required-result rules in the scoped
  convention command. Classify their unused-result diagnostics with the
  existing baseline handling. Leave ordinary PHPStan configuration to its
  own ruleset.
- Keep the meaning of unannotated calls in review. Calls made for an actual
  side effect may discard an optional result.

## Risks / Trade-offs

The checker relies on PHPStan resolving the call and its declared contract.
Review covers dynamic calls and unannotated value providers.
