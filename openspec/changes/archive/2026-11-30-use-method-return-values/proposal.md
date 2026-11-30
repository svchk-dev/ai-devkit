# Proposal

## Why

A call to a value provider can obscure validation when the caller discards the
result and relies only on an exception. An explicitly named guard makes the
caller's intent visible.

## What Changes

- Document how to use value providers and dedicated validation methods in PHP.
- Check required method results in the existing Codex completion workflow.

## Capabilities

### New Capabilities

### Modified Capabilities

- `development-toolkit`: Shared PHP guidance and scoped method-result checks.

## Impact

Shared coding guidance and the installed PHP convention check apply to
consumers regardless of how they organize their classes.
