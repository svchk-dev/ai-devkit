# Proposal

## Why

The shared coding standard explains how to name and place typed objects, but
gives few cues for choosing one at the point where an agent is writing code.
An internal associative array with many named fields can hide the shape of a
result, and a long parameter list can hide which values describe one operation's
environment.

## What Changes

- Recommend a feature-local DTO when a function, method or callback assembles
  or returns named fields that form a single internal record.
- Recommend an explicit typed context parameter when related environment or
  rendering settings travel together through an operation.
- Add project-neutral PHP examples for both choices and explain when existing
  types and external array contracts are appropriate.

## Capabilities

### New Capabilities

### Modified Capabilities

- `development-toolkit` — Shared PHP guidance for choosing DTOs and typed
  operation contexts.

## Impact

The recommendation applies through the distributed coding standard when
authors write or review affected PHP code. Adoption is incremental and follows
existing consumer contracts and documented exceptions.
