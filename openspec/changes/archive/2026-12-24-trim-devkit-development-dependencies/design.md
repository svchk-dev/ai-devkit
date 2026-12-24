# Design

## Context

The [proposal](proposal.md) separates the checkout from the Laravel hosts
created by `tests/Consumer/run.mjs`. The checkout already declares its own
source root and architecture command. Its tests extend PHPUnit's test case.

## Goals / Non-Goals

Keep the [source checks](specs/development-toolkit/spec.md) reproducible
and preserve the existing consumer tests. Leave runtime constraints, shared
profile validation and generated resources alone.

## Decisions

- Drop the checkout's `laravel-package` selection. Making Testbench optional
  in the shared validator would hide missing hosts in actual package projects.
  Run the checkout's `doctor` in `make check` to catch mismatched prerequisites.
- Retain Laravel Framework for the filesystem helper and the real service
  provider, event and job contracts exercised by the PHP tests. Stubs would
  reduce coverage. Pint and PHPUnit run directly in the local checks.
- Use Composer to remove the four unused root packages and prune unreachable
  dependencies. Preserve existing pins and avoid an unrestricted update.
  The independent fixtures already install the tools their checks invoke.

## Risks / Trade-offs

- A stale vendor directory could hide a missing dependency. Check the lock,
  installed packages and diagnostics after installing the reduced graph.
- An accidental change to consumer behavior could pass local unit tests.
  Exercise both application layouts, package boot and the missing-host error.

## Migration Plan

Contributors run the locked Composer install after updating the checkout.
Consumers need no migration. To roll back, restore the previous manifest,
lock, adapter and checks together and reinstall the previous lock.
