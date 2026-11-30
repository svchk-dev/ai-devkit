# Proposal

## Why

An identifier can hide the intent of a change when it uses an unfamiliar synonym
or names a state query like an action. The shared standard already asks for
concrete names, and independent reviewers need more specific criteria for applying
that guidance consistently.

## What Changes

- Document how to name methods, classes, and variables using familiar terms that
  describe their actual behavior, responsibility, or value at the point of use.
- Give independent reviewers a concrete way to identify misleading names in the
  changed scope and report an actionable correction.
- Use a trusted Codex `Stop` hook's existing independent-review requirement to
  enforce that a confirmed naming violation is resolved before completion.

## Capabilities

### New Capabilities

### Modified Capabilities

- `development-toolkit`: Define the shared standard for clear identifier names.
- `agent-development-workflow`: Specify how an independent reviewer checks names
  and how a confirmed finding affects completion.

## Impact

The change affects distributed coding standards, reviewer guidance, and the
verification of the existing Codex completion path. Project vocabulary and
documented exceptions belong to the consumer. The change uses the existing tools
and consumer configuration.
