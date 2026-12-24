# Proposal

## Why

The standalone tool image pins PHP 8.5.11 and Composer 2.10.3. Local and hosted verification need a reproducible PHP 8.6.1 toolchain with matching analysis and JavaScript settings.

## What Changes

- Pin PHP 8.6.1 and Composer 2.11.4 by OCI index, rebuild on Debian Trixie and verify the selected OS packages and extensions.
- Align host and CI Node 26.15.1 and npm 12.2.3. Exercise the source checkout and generated consumers using the rebuilt image.
- Maintain the distinction between the verified development environment and the supported range for installed packages.

## Capabilities

### New Capabilities

None.

### Modified Capabilities

- `development-toolkit` — Verify a reproducible tool image and host toolchain for standalone and consumer acceptance.

## Impact

Apply after `update-composer-and-npm-dependencies`. Preserve the standalone Docker workflow and optional integrations. No new services, consumer deployment configuration, distribution changes to unrelated integrations or publication are requested.

The [design](design.md) fixes the 2026-12-24 targets for separate manual runs. If a target becomes unsafe or unavailable, report the exact conflict and reconcile the affected plans before selecting a replacement.
