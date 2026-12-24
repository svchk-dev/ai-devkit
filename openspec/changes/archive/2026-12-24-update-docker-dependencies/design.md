# Design

## Context

The standalone `Dockerfile` currently supplies PHP 8.5.11 and Composer 2.10.3. The Make targets and fixture runner use a locally built tool image. Node and npm are host tools selected separately in CI. An image-only update would leave the analysis target and consumers behind.

## Goals / Non-Goals

Reproduce the same platform for maintainers, hosted checks and all synthetic profiles. Do not add Compose, application processes, persistent services or a dependency on a particular consumer project.

## Decisions

### Platform snapshot for 2026-12-24

Use PHP 8.6.1 (analysis version `80601`), Composer 2.11.4, Node.js 26.15.1 LTS and npm 12.2.3. Node and npm run on the host and CI runner. Align versions where used. Do not add unrelated services.

The following OCI index digests were obtained from the registries on the snapshot date. Resolve by digest and verify the expected tag, supported platforms and observed binary versions. A tag alone may change. Reconcile any changed or unavailable index explicitly before adoption. Do not silently move to a later build or a moving alias.

```text
php:8.6.1-fpm-trixie@sha256:cc26e15a96c62e9851b836c8f4ebf275092f6c0ae7205b0b768dbb281396b7e7
composer:2.11.4@sha256:e9b7acaf51666397cca0df2e570b7e1bf01a3bb8154737244025b6e215baaa0e
```

Use the official Debian Trixie variants to keep the base distribution consistent. Rebuild the full set of OS packages explicitly installed by the project, including build-only libraries. Use the same signed [Debian](https://snapshot.debian.org/archive/debian/20261224T000000Z/) and [security](https://snapshot.debian.org/archive/debian-security/20261224T000000Z/) package sets at `20261224T000000Z` for this resolution. Record package versions and architecture from clean builds. Compare common packages for the same distribution and architecture. Preserve repository signature checks and stop on an unavailable or unsafe selection. Avoid holding future security updates indefinitely. Vendor-managed layers are identified by their image digest.

Apply `update-composer-and-npm-dependencies` first. Keep the resulting application locks, changing platform metadata only where required. A mismatched lock or failed real platform check blocks the switch. Neither the host's Docker installation nor a published package is updated by running this plan.

### Verify actual executables and consumers

Retain the multi-stage Composer copy and standalone `make build` path. Refresh Git, unzip and the extension build libraries, then verify mbstring, pcntl and ZIP. Check the local image selected by `tooling/php.sh` and `tests/Consumer/run.mjs`, including explicit `DEVKIT_PHP_IMAGE` rehearsals. A reused local tag alone cannot prove what ran.

Align `phpstan.neon` and the generated PHPStan target in `tests/Consumer/run.mjs`. Keep synthetic negative cases and earlier-version samples meaningful. Match `.nvmrc`, package manager, engines, lock metadata and `.github/workflows/checks.yml`. A host-only change would leave the container platform untested. Keep the source checkout's direct verification independent of optional integrations.

## Risks / Trade-offs

- A single new image cannot prove support for every PHP version permitted by the library. Retain verified compatibility results for the previous line and document the actual scope of each run.
- Changes to base libraries can alter extension availability. Check capabilities and platform requirements in the built image before running fixtures.

## Migration Plan

Record the previous tool image identity, build a fresh candidate, reinstall from reviewed locks and exercise `make check` and `make test-consumer`. Restore the previous Dockerfile, analysis target, host settings and matching image on failure. Only test-owned temporary workspaces are disposable.
