# Proposal

## Why

The shared standards cover responsibility boundaries, but give consumers few
JavaScript-specific cues for placing feature code or deciding who owns state.
Agents need concrete guidance for decomposing a feature and choosing an object
or a function based on what the code does.

## What Changes

- Add a shared JavaScript standard for organizing new and materially changed
  code by feature, with focused components and explicit module boundaries.
- Prefer an object or class for a responsibility with its own mutable state or
  lifecycle. Use the framework's native component and state primitives where
  they own that responsibility. Keep simple standalone operations as functions.
- Show the choices in a project-neutral example and use the same criteria in
  independent review of the affected code.

## Capabilities

### New Capabilities

### Modified Capabilities

- `development-toolkit` gains discoverable JavaScript architecture guidance for
  consuming projects.

## Impact

The package adds a standard linked from its existing coding guidance and
standards index. Consumers adopt it through their existing Devkit integration.
The guidance applies within the current JavaScript task and respects existing
framework contracts and documented project exceptions.
