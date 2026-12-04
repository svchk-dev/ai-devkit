# Tasks

## 1. Update the shared coding standard

- [x] 1.1 Add the DTO and context recommendations to `Classes and typed objects`
  in `standards/coding.md`. Verify the wording covers assembly as well as
  returns, forwarding related settings, natural types and required array shapes.
- [x] 1.2 Add the report preview and rendering examples. Read each producer and
  call site together to verify property types, explicit dependencies and how the
  example follows the existing factory and role-naming conventions.
- [x] 1.3 Apply the AI Devkit release policy and verify that `CHANGELOG.md` has an
  `Unreleased` entry describing the updated guidance.

## 2. Verify the change

- [x] 2.1 Run `make check-docs` and verify the revised standard against each
  acceptance scenario in the spec delta.
- [x] 2.2 Obtain a separate read-only review that records its outcome against
  the actual final diff and verification results.
