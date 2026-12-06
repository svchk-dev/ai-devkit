# Proposal

## Why

The default architecture assigns console commands to `Console` and describes
`Main` as shared business code, but it leaves the placement of the classes
created for those commands implicit. Agents can place a command in `Console`
and put its private implementation in `Main`, expanding the shared area with
code that serves only console delivery.

## What Changes

- Define `Console/<Feature>/` as the default home for new commands and the new
  services, components and other classes created solely to support one or more
  commands, including indirect dependencies that serve only those commands.
- Keep shared business operations and neutral contracts in `Main/<Feature>/`.
  Show a console command delegating to `Main` when it needs a business operation
  with an established role beyond console delivery.
- Make the placement rule discoverable from the Laravel console guidance and
  illustrate it with a project-neutral feature example.

## Capabilities

### New Capabilities

### Modified Capabilities

- `development-toolkit` — Clarify ownership of console-only classes within the
  default feature-first area architecture.

## Impact

The shared architecture and Laravel guidance will cover new console work in
consumers using the default layout. Consumer namespaces, source roots and
documented architecture overrides continue to apply. Adoption is incremental.
