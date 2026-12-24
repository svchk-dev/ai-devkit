# Tasks

## 1. Select the standalone image and host tools

- [x] 1.1 Confirm the package refresh supports the [platform snapshot](design.md#platform-snapshot-for-2026-12-24). Inspect both OCI index digests and supported architectures. Record the previous local image identity for rollback.
- [x] 1.2 Update the Dockerfile inputs and system dependencies. Run `make build` and inspect actual PHP 8.6.1, Composer 2.11.4, mbstring, pcntl, ZIP and installed package versions. Verify normal and explicitly selected tool images and rejection of incompatible input.
- [x] 1.3 Align the root and generated PHPStan targets, Node and npm settings, lock metadata and hosted workflow. Check the source and fixture analysis output and host tool versions. Update development and support documentation with the tested scope and verify the setup commands.

## 2. Prove source and profile verification

- [x] 2.1 Run `make setup` and `make composer ARGS='check-platform-reqs'` from the selected image. Verify repeated setup leaves the reviewed package selections unchanged.
- [x] 2.2 Run `make check`, `make test-consumer`, `make agent-conventions` and `make check-docs`. Confirm both application profiles and the package host use the rebuilt image, exercise their expected failures and recover using saved locks.
- [x] 2.3 Collect the required receipts for the selected [verification profile](../../../../devkit.json) before review. For `tooling`, include the compatibility check with `make agent-rehearsal`. Record unavailable trusted-client coverage separately from local results.
- [x] 2.4 Compare observed versions to the snapshot, record actual results separately from hosted CI and obtain independent review. Correct findings and repeat affected checks.
