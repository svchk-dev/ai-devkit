# Tasks

## 1. Source checkout

- [x] 1.1 Remove Deptrac, Larastan, Boost and Testbench with pinned Composer. Validate the manifest, reinstall the lock and compare installed packages and retained versions with the baseline.
- [x] 1.2 Deselect the local package host, add the checkout's `doctor` to `make check` and document the split in the development guide. Verify the checkout's source root and custom architecture and the missing-host diagnostic in a separate package project.

## 2. Integration verification

- [x] 2.1 Run `make check`, `make agent-conventions` and `make test-consumer` with the reduced install. Confirm application checks, package boot and the runtime-only probe succeed.
