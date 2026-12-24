# Proposal

## Why

The Devkit checkout installs four tools that its own checks do not run.
Its local package profile also makes `doctor` require a Testbench host even
though only the independent package fixture boots one.

## What Changes

- Remove Deptrac, Larastan, Boost and Testbench from the root development
  install. Keep Laravel Framework, Pint and PHPUnit for the existing checks.
- Run the checkout's adapter with its explicit `src` root and custom
  architecture command without selecting a Laravel host.
- Verify that independent consumers still exercise their selected integrations
  and that a package consumer still needs Testbench.

## Capabilities

### New Capabilities

None.

### Modified Capabilities

- `development-toolkit` — the source checkout can pass its own diagnostics and
  checks without installing consumer-only integrations.

## Impact

The root Composer manifest, lock, local adapter and development instructions
change. Runtime requirements, consumer profiles, published commands and
the independent consumer verification workflow stay compatible.
