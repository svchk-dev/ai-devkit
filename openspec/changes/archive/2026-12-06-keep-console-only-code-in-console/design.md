# Design

## Context

The `standards/architecture.md` page defines `Console` as a delivery area and
places service entry points at the root of their feature component. The
`standards/laravel.md` page covers console interaction. The default architecture
checker maps namespaces to areas and permits `Console` to depend on `Main`.
That check validates the direction of dependencies, while class ownership
depends on the class's responsibility and callers.

## Goals / Non-Goals

An author or reviewer can identify the owner of a new class from its
responsibility and actual consumers. Apply the guidance to new console work
within existing command registration and explicit consumer overrides.

## Decisions

- Put the rule next to the area layout in `standards/architecture.md`. Link to
  it from `Console interaction` in `standards/laravel.md` so the rule has one
  maintained source that readers can reach while adding a command.
- Follow direct and indirect use through the command's collaborators. Place
  command-specific orchestration, input handling, formatting and supporting
  types with their feature in `Console`. Components used by several commands
  can share a console feature. Keep service entry points at the feature root
  and use role groups where useful. Reuse established shared business
  operations in `Main` and place new operations shared across delivery areas
  there. Base placement on current requirements.
- Illustrate the rule with an inventory export. The export command, its export
  service and the CSV formatter that the service calls live under
  `Console/Inventory/`. The service reads an inventory snapshot from
  `Main/Inventory/`, where the operation also serves a web caller. Show paths
  relative to the configured source root, with `App` as a Laravel application
  example, and apply the same placement to a configured package namespace.

## Risks / Trade-offs

- A console-only class can pass the namespace dependency check from either
  area when its dependency edges are otherwise allowed. Verify ownership in
  review using the class purpose and real call sites. Deptrac continues to
  check dependency direction.
- New console code can reuse existing `Main` classes with a single current
  caller. Review their established business responsibility before classifying
  any new console-specific collaborator.
