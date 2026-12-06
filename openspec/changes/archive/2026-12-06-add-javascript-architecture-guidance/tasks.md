# Tasks

## 1. Add the shared JavaScript standard

- [x] 1.1 Write `standards/javascript.md` with feature placement, component and
  module boundaries, explicit dependencies and review criteria. Review the
  guidance against a multi-part feature, a small cohesive module and a project
  that follows its own layout or framework contract.
- [x] 1.2 Document the project-neutral editor example with a stateful autosave
  owner and a simple function. Verify instance isolation, cleanup on explicit
  discard and the function case against the delta. Run any executable example
  with the project's pinned Node version.

## 2. Connect the standard to consumer entry points

- [x] 2.1 Link the JavaScript standard from `standards/index.md` and
  `standards/coding.md`. Use the existing consumer fixtures to verify that the
  installed package and legacy managed snapshot include the page and that both
  entry points resolve to it. Run `make check-docs`.
- [x] 2.2 Record the distributed guidance under `Unreleased` following the
  AI Devkit release policy. Verify the changelog entry describes the guidance
  as a shared default for the current JavaScript scope.

## 3. Verify the complete change

- [x] 3.1 Match the completed guidance and consumer evidence to each delta
  scenario. Obtain a separate read-only review of the final scope and actual
  verification results.
