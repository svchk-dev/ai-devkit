# Proposal

## Why

The current feature-first guidance gives Api a generic directory and leaves
the choice of client contract open. Authors need a predictable place for a versioned integration
and for the browser requests of an existing Web feature, including the input,
response and access checks for each operation.

## What Changes

- Define separate defaults for independently versioned integrations under
  `/api/v{major}/` and same-origin frontend operations under `/rest-api/`.
  Apply RESTful resource naming, HTTP method semantics and explicit status
  codes to both. Ordinary document actions remain separate.
- Match each integration URL major to an `Api/V{major}/<Feature>` directory
  and namespace. Keep shared registration and authentication outside versions.
- Put browser actions under `Web/<Feature>/Controllers/Rest` with a `Rest`
  class prefix and matching feature-local request and response types.
- Give each endpoint its own typed Laravel request and response. Make shared
  access checks automatic at the route group and keep operation authorization
  explicit. Include concrete examples, failure cases and review criteria.

## Capabilities

### New Capabilities

### Modified Capabilities

- `development-toolkit` — Add discoverable guidance for choosing, implementing
  and reviewing versioned integrations and frontend REST operations in the
  default Laravel architecture.

## Impact

This changes shared guidance for Laravel applications and packages. Preserve
configured roots, namespaces, documented architecture overrides and existing
public contracts. Installation and sync do not move files or register routes.
No consumer runtime, route generator, authentication provider or automatic
enforcement rule is added.
