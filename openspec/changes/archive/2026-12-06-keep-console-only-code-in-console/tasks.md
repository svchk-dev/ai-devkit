# Tasks

## 1. Update the distributed guidance

- [x] 1.1 Add the placement rule and inventory example to
  `standards/architecture.md`. Walk through a new command with direct and
  indirect collaborators, a component shared by two commands, and a `Main`
  operation reused from `Console`. Check the feature-root service placement,
  a package with a configured namespace and source root, and a consumer with
  an explicit architecture override.
- [x] 1.2 Link to the new rule from `Console interaction` in
  `standards/laravel.md`. Follow the link to the rule and example, verify that
  the console interaction guidance remains applicable, and run
  `OPENSPEC_TELEMETRY=0 make check-docs` to validate the guides and spec delta.
- [x] 1.3 Apply the AI Devkit release policy and verify that the `Unreleased`
  section in `CHANGELOG.md` records the clarified console placement guidance.

## 2. Review the completed change

- [x] 2.1 Obtain a separate read-only review of the final diff and actual
  verification results against the delta scenarios and repository scope.
