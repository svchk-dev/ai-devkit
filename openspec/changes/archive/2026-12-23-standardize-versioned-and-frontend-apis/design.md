# Design

## Context

The [proposal](proposal.md) extends the feature-first consumer layout.
`standards/architecture.md` currently shows one generic Api row.
`standards/laravel.md` describes thin route files and controller actions.
Neither tells authors how to separate two clients of the same feature. Both
applications and packages need the same relative layout under their configured
PSR-4 root. Follow the [capability delta](specs/development-toolkit/spec.md).

## Goals / Non-Goals

Make an operation traceable from its route to its input, output and access
policy. Keep HTTP details in their delivery area. Preserve local architecture
overrides, application-specific policies and existing public contracts.
This is guidance for consumers. Toolkit internals, runtime middleware, route
generation, automated enforcement and consumer migrations are out of scope.

## Decisions

### Choose by client and lifecycle

An independently deployed integration has a versioned contract. A feature
shipped with a site's own browser client has a same-origin frontend contract.
Both can use REST semantics. Returning JSON alone cannot distinguish them.
Keep document navigation in `routes/web.php`. A shared controller switching
on a header would couple the two clients' credentials, representations,
compatibility and failure behavior.

Use a feature-first layout within each integration major. For a Laravel
application with an `App` namespace the following paths are relative to `app/`.

```text
Api/ApiServiceProvider.php
Api/Access/Middleware/AuthenticateClient.php
Api/V1/Catalog/Controllers/ProductController.php
Api/V1/Catalog/Requests/ProductRequest.php
Api/V1/Catalog/Responses/ProductResponse.php
Web/Catalog/Controllers/CatalogController.php
Web/Catalog/Controllers/Rest/RestProductListController.php
Web/Catalog/Requests/Rest/RestProductListRequest.php
Web/Catalog/Responses/Rest/RestProductListResponse.php
Main/Catalog/ProductService.php
```

For example, `App\Api\V1\Catalog\Controllers\ProductController` takes
`ProductRequest` and returns `ProductResponse`. The page controller and
`App\Web\Catalog\Controllers\Rest\RestProductListController` are siblings
across the `Rest` boundary. The latter takes `RestProductListRequest` and
returns `RestProductListResponse`. A package rooted at `src/` under
`Example\Library` uses `Example\Library\Api\V1\Catalog\Controllers\ProductController`
and `Example\Library\Web\Catalog\Controllers\Rest\RestProductListController`.
Apply the consumer's configured root, namespace and documented exceptions.

Keep each area dependent only on itself and Main. Both areas can call the
same business service directly. A transport conversion has no independent
event consumer. Publication, ownership and other business checks remain
authoritative in their domain even when a result is cached.

### Make registration and version boundaries explicit

| Client | Route file | Example effective route | Example route name |
| --- | --- | --- | --- |
| Integration | `routes/api.php` | `GET /api/v1/products/{product}` | `api.v1.products.show` |
| Browser | `routes/rest-api.php` | `GET /rest-api/products` | `rest.products.index` |
| Document | `routes/web.php` | `GET /products` | `products.index` |

The owning provider or application bootstrap registers each group once.
Account for Laravel's configured API prefix and any package name prefix.
Keep files declarative, with stable names, constraints, middleware and
class references. Generate URLs by name, preserving the installation base
path. Check method and path overlaps, implicit HEAD and name conflicts in
the host before and after route caching.

Use lowercase `v1` in the URL and `V1` in both directory and namespace.
A URL-only version leaves shared classes vulnerable to accidental contract
changes. Keep compatible additions in the current major. Put incompatible
operations under a new major with independent types, routes, tests and a
documented support window for earlier versions. Create only used versions
and features. Keep common registration and authentication outside `V1`.
The unversioned frontend evolves with its callers and requires coordinated
adoption when a published route or payload changes.

### Give every API operation a visible contract

Use a dedicated invokable `<Operation>Controller` with a typed
`<Operation>Request` and `<Operation>Response` in the feature's respective
`Controllers`, `Requests` and `Responses` directories. For frontend operations
add the `Rest` subdirectory to each role and prefix all three class names
with `Rest`. Apply this even to a GET without a body or a 204 response.
Keep HTML actions in the feature's ordinary `Controllers` directory.
The general allowance for a fixed route closure still applies outside these
API operations. A generic request and an anonymous array hide the operation's contract.

Use a Laravel Form Request for transport validation and operation-specific
authorization. Allowlist inputs, distinguish query, route and body values,
and pass validated data to the owning service. Keep reusable business
validation there. Keep the controller focused on orchestration. Define
the public fields, serialization, headers, statuses and safe errors in the
response contract. Reuse shared transport policies where identical. Avoid
exposing entire models, exception details or unreviewed request values.

### Authenticate the integration group once

Apply shared middleware automatically to the protected group. Controller
inheritance or injecting an access helper into each action allows one missed
call to bypass a check. Authenticate before resolving operation input.
Supply verified identity and capabilities through trusted request attributes.
The operation request checks its required capability even for a bodyless
read. Never take grants from query, body or caller-selected headers.

For a protected server client use a stateless, deny-by-default policy.
Require HTTPS, reject absent, ambiguous, malformed and revoked credentials
and keep credentials out of URLs, responses, logs and browser code. Session
cookies and CORS confer no permission. For a bearer example, verify secure
digests, support rotation and replace configured client grants so removed
defaults cannot reappear. Apply an attempt limit before authentication and
a client limit after it. Document trusted proxy handling and safe failure
when dependencies are unavailable. Actual mechanisms, limits, permissions
and configuration keys belong to the consumer.

### Apply resource semantics to the frontend and integrations

Name collections and resources with nouns. Use query parameters for filters,
pagination and an explicit locale where relevant. Keep GET and HEAD safe.
Use POST for creation or submission, PUT for complete replacement, PATCH for
partial changes and DELETE for removal. Preserve idempotence for PUT and
DELETE. Document retry and duplicate handling for non-idempotent writes.
Expose only needed operations. A full set of CRUD routes would grant
unrequested operations.

Use 200 for a representation, 201 with a resource location when created
and addressable, and an empty 204 when no content is returned. Specify
the error body and status, including 401 with a challenge for missing or
invalid authentication, 403 for denied access, 404 for absent or hidden
resources, 405 with `Allow` for unsupported methods, 422 for invalid input,
429 with `Retry-After` for throttling and 503 for temporary unavailability.
Keep protected responses private and non-storable. Test failure headers
as well as successful responses.

For frontend reads, generate same-origin URLs without integration credentials.
Validate locale without changing user preference. Enforce origin, availability,
rate limits and live access checks. Return a documented representation, usually
JSON. A theme may need escaped, server-rendered fragments inside JSON.
Keep full documents, login redirects and error pages out of scripted replies.
Use session and CSRF protection for session-backed writes. A separately
documented native form fallback may redirect with 303 to a trusted local
destination. An opaque signal can require uniform empty 204 responses and
its own origin, signature and replay protection. Limit these exceptions to
the operations that explicitly require them.

## Risks / Trade-offs

- Type proliferation → Keep operation types small and reuse shared validation,
  rendering, access middleware and business services. Avoid speculative layers.
- Guidance drifting across files → Keep layout in the architecture standard,
  HTTP behavior in the Laravel standard and link both from the standards index.
- Client breakage → Test actual methods, payloads, headers, failures and
  middleware in a host, including cached routes and documented fallbacks.
  Treat existing public names and addresses as compatibility decisions.

## Migration Plan

Deliver the linked source standards, neutral examples and review checks
through the normal toolkit version workflow. Verify the installed guidance
and preserve explicit consumer overrides. Consumers plan any code or URL
migration separately. Rolling back guidance means restoring the previous
standards revision without changing consumer routes or application data.
