# Changelog

## Unreleased

- Remove Deptrac, Larastan, Boost and Testbench from the source checkout's
  development dependencies. Consumer profiles and requirements stay unchanged.
- Refresh the Composer verification dependencies and exercise the quality tools
  with PHPStan 2.4.1 and Symfony Process 8.2.2 on PHP 8.5.11 and 8.6.1.
- Use PHP 8.6.1 and Composer 2.11.4 in the standalone tool image, with Node
  26.15.1 and npm 12.2.3 in local and hosted verification.

## v0.11.1 (2026-12-24)

- Skip the full suite by default for simple class and method renames that
  preserve behavior and supported contracts. Where local rules allow, use an
  existing code profile or [add a rename profile](docs/adapter.md#verification-profile-for-simple-renames).
  Existing settings, independent review and release checks still apply.

## v0.11.0 (2026-12-23)

- Add Laravel guidance for [versioned integrations and same-origin frontend REST](standards/laravel.md#integration-and-frontend-routes),
  with separate document actions, typed requests and responses, access checks
  and HTTP review scenarios. Installation and sync leave consumer routes and
  local architecture overrides intact.

## v0.10.3 (2026-12-17)

- `add-to-codex` now warns when the catalog selects the marketplace root
  and reports when it cannot determine the layout. See how to
  [check and replace an older plugin](docs/usage.md#replace-an-older-codex-plugin).

## v0.10.2 (2026-12-10)

- Keep Git metadata outside the Codex plugin so unchanged hooks retain approval
  across launches and equivalent reinstalls. Existing users should
  [replace the old installation](docs/usage.md#replace-an-older-codex-plugin)
  and review the repackaged hooks once if prompted.

## v0.10.1 (2026-12-06)

- Clarify that new console commands and their console-only collaborators belong
  in `Console/<Feature>/` under the default architecture.

## v0.10.0 (2026-12-06)

- **Breaking:** Rename `openspec-push-changes` and `update-to-actual-version`
  to `devkit-openspec-push-changes` and `devkit-update-to-actual-version` in
  Codex and Boost. Refresh your skill catalog and update saved invocations.
- Display both skills with the AI Devkit prefix in the Codex picker.

## v0.9.0 (2026-12-06)

- Add shared guidance for organizing new and materially changed JavaScript by
  feature, with focused components, explicit state ownership and standalone
  functions for simple operations.

## v0.8.0 (2026-12-04)

- Add `update-to-actual-version` for Codex and Boost to update to the latest
  stable AI Devkit release and publish the scoped update under local policy.
- Apply the project-neutral content rule across the public repository and its
  release materials.

## v0.7.4 (2026-12-04)

- Recommend DTOs for structured internal records and typed contexts for related
  operation settings, with PHP examples for both.

## v0.7.3 (2026-12-03)

- Document when to use PHP traits for shared behavior and how to make their
  requirements explicit.
- Define what belongs in Laravel route files and when to use a controller action.

## v0.7.2 (2026-12-02)

- Associate Codex Desktop reviews with their exact prepared request when the
  client omits the reviewer role and exposes the matching child task.
- Keep pending work visible without repeating a completion warning on later
  turns over unchanged task inputs.

## v0.7.1 (2026-11-30)

- Define clear names for methods, classes and variables and apply the naming
  criteria in the independent review required by the Codex completion hook.

## v0.7.0 (2026-11-30)

- Document explicit validation guards and check discarded `#[\NoDiscard]`
  method results in scoped PHP conventions.

## v0.6.0 (2026-11-27)

- Create changes with the project's OpenSpec CLI. **Breaking adapter change.**
  Keep `openspec` only as an entry in the adapter's `profiles` list, then run
  `vendor/bin/devkit.mjs sync`.

## v0.5.1 (2026-11-25)

- Allow `add-to-codex` to use temporary directories below an empty `.git`
  placeholder while continuing to reject paths inside a Git checkout.

## v0.5.0 (2026-11-25)

- Add `vendor/bin/devkit.mjs add-to-codex` to install or reuse the shared
  Codex plugin and opt the current project into its trusted hooks.
- Bundle `openspec-push-changes` for Codex and Composer skill discovery. It
  follows the current project's OpenSpec and release policy.

## v0.4.0 (2026-11-25)

- Allow consumers to declare additional runtime verification paths in `.devkit`.
- Validate project settings with the selected package when dispatching client hooks.

## v0.3.0 (2026-11-25)

- Add a shared Codex plugin for opted-in, trusted projects. It loads the
  dispatcher from the AI Devkit package selected by each project's Composer lock.
- Add package-owned Pint and PHPStan commands configured through `.devkit`.
- Keep new single-file operational state under the ignored Composer directory.
- Apply adapter-scoped references to native edits before they run.

## v0.2.0 (2026-11-24)

- Add the single-file `.devkit` Composer setup. Explicit sync creates or
  refreshes package metadata without overwriting local settings.
- Read shared resources from the installed package in single-file mode.
  Existing snapshot-based consumers remain supported.
- Invalidate documentation receipts when OpenSpec screenshots or documentation
  checker inputs change.

## v0.1.0 (2026-11-24)

- Introduce shared Laravel coding standards, architecture defaults, optional
  profiles and Composer-managed instructions and skills.
- Provide configurable Pint, PHPStan and Deptrac integrations and a
  consumer-owned adapter for verification and Codex hooks.
- Verify independent Laravel application and package adoption, including
  development-only installation, resource updates and recovery.
