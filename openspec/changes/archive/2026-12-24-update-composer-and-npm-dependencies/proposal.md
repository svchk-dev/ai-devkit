# Proposal

## Why

The source checkout and its generated application and package fixtures select different framework and test tool versions. The local specification tool also needs a major upgrade.

## What Changes

- Update the full Composer and npm graphs, including source development tools, public runtime dependencies and packages selected by generated consumers.
- Align Laravel, Pint, PHPUnit, PHPStan, Symfony Process and fixture integrations with the agreed resolution. Preserve synthetic version transitions and profile isolation.
- Move OpenSpec from 1.14.3 to 2.4.2, verifying the CLI, generated resources, provenance and locked npm dependencies.

## Capabilities

### New Capabilities

None.

### Modified Capabilities

- `development-toolkit` — Require reproducible source and fixture dependency selection with working specification tools and runtime-only consumers.

## Impact

Apply before `update-docker-dependencies`. Keep the public PHP compatibility range where supported, with the new development platform verified separately. No release, consumer-specific configuration, unrelated feature or new skill is requested.

The [design](design.md) fixes the 2026-12-24 targets for separate manual runs. If a target becomes unsafe or unavailable, report the exact conflict and reconcile the affected plans before selecting a replacement.
