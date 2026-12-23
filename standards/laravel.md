# Laravel boundaries

Check installed package versions and version-specific documentation before using
ecosystem APIs. Prefer Laravel's current facilities and existing abstractions.

## HTTP routing

Keep HTTP route files such as `routes/web.php` focused on registering routes,
names, constraints and middleware. Limit route group callbacks to route
registration. Use `Route::view()` to render a view with optional fixed data and
`Route::redirect()` for a fixed redirect. Outside the two API families below,
a route action closure may return a simple fixed response.

Use a controller action when an endpoint interprets or validates request input,
loads or transforms data, makes application decisions, or performs side effects.
Keep controllers focused on coordinating the HTTP request and response. Delegate
substantial or reusable business logic to the appropriate feature service or model.

This route action puts the catalog query and view preparation in the route file.

```php
Route::get('/products', static function (): View {
    $products = Product::query()
        ->where('is_available', true)
        ->get();

    return view('catalog.index', ['products' => $products]);
});
```

Move the query and response into `CatalogController::index()` and register that
action in the route file.

```php
Route::get('/products', [CatalogController::class, 'index'])->name('products.index');
```

## Integration and frontend routes

Use the [client and feature layout](architecture.md#http-clients-and-features)
to choose the action. These are the effective routes relative to the host's
installation base. Each file registers only its own operations.

| File | Method and path | Stable name | Action |
| --- | --- | --- | --- |
| `routes/api.php` | `GET /api/v1/products/{product}` | `api.v1.products.show` | `ProductController::class` |
| `routes/rest-api.php` | `GET /rest-api/products` | `rest.products.index` | `RestProductListController::class` |
| `routes/web.php` | `GET /products` | `products.index` | `[CatalogController::class, 'index']` |

Give the bootstrap or owning provider sole responsibility for loading each
file. Apply each path and name prefix once. With Laravel's
[`withRouting(api: ...)`](https://laravel.com/docs/13.x/routing#the-default-route-files)
and default `api` prefix, group the protected routes in `routes/api.php`
under `v1` with the name prefix `api.v1.`. Register `products/{product}`
with `whereNumber('product')` and `name('products.show')`. Mount the separate
browser file with the site's Web middleware, `rest-api` path and `rest.`
name prefix. It declares `products` with `name('products.index')`. Leave
the document route above in `routes/web.php`.

Check the host's existing names, domains, constraints and method/path pairs
before registration. A package might need a name prefix such as `library.`
if the host already owns `products.index`. Renaming alone cannot resolve a
path collision, including a host HEAD action where GET implies HEAD.
Resolve conflicts explicitly and preserve published names and addresses.
Generate URLs by the final name with the trusted host and base path. Under
`/shop`, `route('rest.products.index')` must point to
`/shop/rest-api/products` on the page's origin.

Keep compatible additions in the current integration major. For a breaking
change add `/api/v2/`, `api.v2.` and separate `Api/V2` operation types
in the matching `Api\V2` namespace. Share version-independent access checks.
Keep v1 routes, types and behavior intact through a documented support window.
Coordinate unversioned frontend changes with all callers, including cached
pages and scripts. Support the old contract during a staggered rollout.

### Protected integrations

Attach a stateless, deny-by-default middleware chain to the protected group
across all majors. A base controller or a helper that each action must call
can leave an operation unprotected. Require HTTPS and verify the effective
order, including middleware priority and any model binding.

1. Limit attempts before credential lookup, including failures. Trust
   forwarded addresses only from configured proxies. A caller must not
   be able to choose its own limit key.
2. Authenticate the client before resolving operation input. For an opaque
   [bearer token](https://www.rfc-editor.org/rfc/rfc6750#section-2.1),
   accept one Authorization header. Reject ambiguous credentials, missing,
   malformed, expired or revoked tokens and session-only requests. Verify
   a secure digest of a high-entropy token using a constant-time comparison.
   Support rotation and revocation. Keep credentials out of URLs, logs,
   traces, responses and browser code.
3. Load current grants for that identity. Replace configured grant lists
   in full so removed defaults cannot return. Set the trusted
   `verifiedClient` request attribute and throttle by verified client ID.
   Fail closed with 503 if a required identity, grant or limiter store is
   unavailable.
4. The operation's Form Request checks its own capability before validation.
   A session, CORS permission or a claim in the query, body or caller-supplied
   headers grants no capability. Pass validated inputs and any required
   trusted identity to Main. Recheck record access and business invariants
   there, including after permission changes.

For the product read, an absent or revoked token gets 401. A verified
client without `products.read` gets 403 even if it sends that grant itself.
Either limiter can stop the request with 429. None of these paths reaches
the product service. The consumer chooses the authentication mechanism,
configuration keys, grants and limits.

### Resources and methods

Use plural nouns for collections and identifiers for members, such as
`/products` and `/products/15`. Register only required operations. Avoid a
full resource declaration for a read-only collection. Follow
[HTTP method semantics](https://www.rfc-editor.org/rfc/rfc9110#section-9).

| Method | Intent | Check |
| --- | --- | --- |
| GET, HEAD | Read a representation or just its headers | Both are safe. HEAD sends no body. |
| POST | Create in a collection or submit work | Specify how retries and duplicate submissions are handled. |
| PUT | Replace the full resource | Repeating the request has the same intended effect. |
| PATCH | Apply a partial change | Define omitted fields, nulls and whether a retry can repeat an effect. |
| DELETE | Remove the resource | Preserve idempotence even if a repeat returns a different status. |

For non-idempotent writes, define a duplicate policy such as a scoped
idempotency key or disallow automatic retries. Allowlist route identifiers,
query filters, pagination, locale and body fields by source. Validate their
types and bounds and pass only validated values to the service. Keep
reusable business validation in Main.

### Typed operations

Give every API operation an invokable `<Operation>Controller`, a Laravel
[Form Request](https://laravel.com/docs/13.x/validation#form-request-validation)
named `<Operation>Request` and a concrete `<Operation>Response`. This includes
bodyless reads and empty replies. Use the same operation name across all
three roles, including the frontend `Rest` prefix. Keep each class in its
own file. The examples share a Main service that returns published products
and enforces visibility even when reading cached data.

#### Integration product

`GET /api/v1/products/15` needs the verified client's read capability.
Validate the numeric route parameter directly so a query value or body
cannot select another product. The service reports a missing or hidden
product as a domain failure that the HTTP layer maps to 404.

```php
namespace App\Api\V1\Catalog\Requests;

use App\Api\Access\VerifiedClient;
use Illuminate\Foundation\Http\FormRequest;

final class ProductRequest extends FormRequest
{
    public function authorize(): bool
    {
        $verifiedClient = $this->attributes->get('verifiedClient');

        return $verifiedClient instanceof VerifiedClient
            && $verifiedClient->can('products.read');
    }

    public function validationData(): array
    {
        return ['product' => $this->route('product')];
    }

    public function rules(): array
    {
        return ['product' => ['required', 'integer', 'min:1']];
    }
}
```

```php
namespace App\Api\V1\Catalog\Controllers;

use App\Api\V1\Catalog\Requests\ProductRequest;
use App\Api\V1\Catalog\Responses\ProductResponse;
use App\Main\Catalog\ProductService;

final class ProductController
{
    public function __invoke(
        ProductRequest $productRequest,
        ProductService $productService,
    ): ProductResponse {
        $product = $productService->publishedProduct((int) $productRequest->validated('product'));

        return new ProductResponse($product);
    }
}
```

```php
namespace App\Api\V1\Catalog\Responses;

use App\Main\Catalog\Models\Product;
use Illuminate\Http\JsonResponse;

final class ProductResponse extends JsonResponse
{
    public function __construct(Product $product)
    {
        parent::__construct(
            ['id' => $product->id, 'name' => $product->name],
            200,
            ['Cache-Control' => 'private, no-store'],
        );
    }
}
```

#### Frontend collection

The document action renders the page. Its script fetches
`GET /rest-api/products?locale=en&page=2` as JSON. The site's
`browse-catalog` ability checks access for the current visitor, including
guests where allowed. Only the validated query fields reach the service.

```php
namespace App\Web\Catalog\Requests\Rest;

use Illuminate\Foundation\Http\FormRequest;
use Illuminate\Support\Facades\Gate;

final class RestProductListRequest extends FormRequest
{
    public function authorize(): bool
    {
        return Gate::allows('browse-catalog');
    }

    public function validationData(): array
    {
        return [
            'locale' => $this->query('locale', 'en'),
            'page' => $this->query('page', 1),
        ];
    }

    public function rules(): array
    {
        return [
            'locale' => ['required', 'string', 'in:en,fr'],
            'page' => ['required', 'integer', 'between:1,100'],
        ];
    }
}
```

```php
namespace App\Web\Catalog\Controllers\Rest;

use App\Main\Catalog\ProductService;
use App\Web\Catalog\Requests\Rest\RestProductListRequest;
use App\Web\Catalog\Responses\Rest\RestProductListResponse;

final class RestProductListController
{
    public function __invoke(
        RestProductListRequest $restProductListRequest,
        ProductService $productService,
    ): RestProductListResponse {
        $products = $productService->publishedProducts(
            $restProductListRequest->validated('locale'),
            (int) $restProductListRequest->validated('page'),
        );

        return new RestProductListResponse($products);
    }
}
```

```php
namespace App\Web\Catalog\Responses\Rest;

use App\Main\Catalog\Models\Product;
use Illuminate\Http\JsonResponse;
use Illuminate\Support\Collection;

final class RestProductListResponse extends JsonResponse
{
    /** @param Collection<int, Product> $products */
    public function __construct(Collection $products)
    {
        $items = $products->map(static fn (Product $product): array => [
            'id' => $product->id,
            'name' => $product->name,
        ])->values()->all();

        parent::__construct(['items' => $items], 200);
    }
}
```

### Responses and failures

Specify public fields, serialization, media type, status and headers for
each outcome. The reads above return 200 with `Content-Type: application/json`.
The item contains an integer `id` and string `name`. The collection returns
an `items` list, including `{"items":[]}` for an empty page. Never serialize
whole models, raw input or exceptions. Return 201 for creation with
`Location` when the new resource is addressable. Use 204 for success with
no content, with zero body bytes and no JSON envelope.

Define a shared error renderer where contracts agree. Cover failures before
the action runs, including unmatched routes, middleware and Form Requests.
Preserve required headers and return safe JSON even when the framework
would redirect or render HTML. Apply `Cache-Control: private, no-store` to
protected responses, including errors. Example error contracts follow.

| Status | Meaning | JSON body and required headers |
| --- | --- | --- |
| 401 | Missing or invalid integration authentication | `{"error":"unauthenticated"}` and `WWW-Authenticate: Bearer` for this scheme |
| 403 | Access denied | `{"error":"forbidden"}` |
| 404 | Missing or hidden resource | `{"error":"not_found"}` in either case |
| 405 | Unsupported method on a known path | `{"error":"method_not_allowed"}` and actual `Allow`, e.g. `Allow: GET, HEAD` for POST to the read-only collection |
| 422 | Invalid input, e.g. `?page=0` | `{"message":"Invalid input.","errors":{"page":["Invalid page."]}}` |
| 429 | Attempt or client limit reached | `{"error":"rate_limited"}` and `Retry-After` with the wait in seconds |
| 503 | Temporary dependency failure | `{"error":"unavailable"}` |

### Browser protections and fallbacks

Generate same-origin URLs by name. Never send an integration credential to
the browser. Enforce the site's origin policy, availability, rate limits and
current visitor access even on reads. A validated locale selects this
representation without changing the visitor's preference. If the theme
needs HTML fragments, document their JSON fields and escape interpolated
values for their HTML context. Scripted responses exclude whole documents,
login redirects and HTML error pages.

For session-backed writes require the session, operation authorization and
[CSRF protection](https://laravel.com/docs/13.x/csrf). Define the failure
status and safe JSON for each rejection. For example, an authorized
`DELETE /rest-api/saved-products/15` removes only the visitor's saved entry
and returns an empty 204. A denied request leaves it intact.

Declare exceptions per operation and test them separately. A native form
POST to `/saved-products` can apply the same write protections and redirect
after saving with 303 and `Location` from the trusted local `products.index`
route. Never redirect to an unchecked input URL. An opaque signal may
require a uniform empty 204 even on rejection. Enforce origin, signature
and replay checks before any effect and verify that failures reveal no
state.

### HTTP review scenarios

- Trace each named route to its action, request and response under the
  configured namespace and source root. Check the document separately.
  Confirm that both clients use Main's policy without cross-area imports.
- Compare the host's route list and actual dispatch with the route cache
  cleared and rebuilt. Check domain, path, constraints, name, method,
  action and effective middleware order. Generate URLs under a subpath.
  Look for duplicate names, repeated prefixes and shadowed routes, including
  implicit HEAD. Probe unsupported methods for 405 and `Allow` and confirm
  there are no unintended CRUD actions.
- Exercise the bodyless v1 read with a conflicting query identifier. Assert
  the route wins, only public fields appear, HEAD has no body and protected
  successes and failures carry the cache policy. Hide the product after a
  warm read and verify both clients lose access.
- Trace attempt limiting, authentication, client limiting, authorization
  and validation in order. Try missing, ambiguous, malformed and revoked
  credentials, a session alone, forged capabilities and removed grants.
  Exhaust each limit independently and take required stores offline.
  Check 401 with its challenge, 403, 429 with `Retry-After` and 503 as
  applicable. Verify no protected work or secret disclosure, including
  in logs.
- Fetch the same-origin collection from the document without a server
  credential. Try empty results, invalid pages and unsupported locales.
  Check JSON, including 422, unchanged preferences and no HTML or redirect.
  Test the origin policy, throttling and loss of availability.
- Repeat writes and assert the documented effect. Deny missing sessions,
  insufficient permissions and failed CSRF checks without mutation. Check
  the declared success status, headers and body, including an empty 204.
  Exercise any native 303 and its local destination separately. For an
  opaque signal compare valid, forged and replayed requests for identical
  empty replies and the intended side effects only.
- Run the earlier major's contract tests alongside the new major's tests.
  Verify separate types and unchanged earlier URLs, payloads and failures
  with the same access checks. Exercise the frontend change with its
  updated callers together and any old clients still served during rollout.

## Storage and configuration

Use simple Laravel migrations without speculative table/column existence checks.
Separate explicit, repeatable seed population from schema changes. Never rewrite
an applied migration. Honor selected model classes, connections, tables, scopes
and transaction boundaries throughout services, repositories and extensions.

Primary deployment settings use direct `env('KEY', default)` lookups in config;
runtime reads `config()` so cached configuration remains authoritative. Keep
models, resource classes, catalogs and technical tuning in PHP. Avoid custom env
parsers/validators. Document keys, defaults and cache/process refresh. Preserve
explicit host values and secrets when adopting published configuration.

Use model factories and Faker for generated demo/test attributes. Keep reference
catalogs and exact business-scenario values explicit. Seeders coordinate supported
operations, repeatability and required locale/invariant behavior; do not create
large custom placeholder-text generators. Ensure their dependencies exist where
they are documented to run, including runtime consumers where applicable.

## Guards, caching and events

Keep authorization, validation and invariants at every supported boundary, including
direct model writes when the contract supports them. Service delegation alone
does not cover a bypass path. Public reads must retain authoritative access and
privacy guards.

Assess reusable public entity data, lists, counts, navigation and locale equivalents
for caching. Use Laravel facilities and the project's shared mechanism where
available. Define finite retention, identity/locale/storage isolation and complete
dependencies. Invalidation is part of the feature: supported writes, publication
and deletion refresh dependent results after the actual outer commit; rollbacks
preserve valid entries. Concurrent fills/failed eviction must not restore revoked
content. Verify warm-read query reduction and observable freshness. Document why a
read is unsuitable for caching. Product-specific derived-export retention follows
the local contract, not a universal toolkit rule.

Use events/subscribers for current independent cross-feature reactions. Record the
producer, actual consumer, ownership, transaction timing, rollback/failure behavior
and verification before implementation. One real consumer is enough when it removes
coupling. Keep guards explicit; required consistency remains synchronous. Prefer
direct calls for simple workflows. Avoid speculative CRUD-event catalogs, payload
hierarchies and parallel event frameworks.

Event classes/files end in Event; jobs end in Job, with matching class/filename.
Use Laravel's Events Dispatchable trait and `EventClass::dispatch(...)`, not the
Bus trait for events. Put subscriber `subscribe(Dispatcher $events): void` before
handlers (after the constructor); register each handler with an explicit multiline
listen call separated by blank lines. Preserve framework callback names.

## Console interaction

Follow the [architecture guidance for console commands and supporting classes](architecture.md#console-commands-and-supporting-classes)
when adding a command or its collaborators.

Use Laravel Prompts with explicit function imports for interactive commands.
Keep business validation in services/models too. Passwords use masked input and
confirmation, never visible text or command arguments. Reject unsupported secret
input modes before storage access. Verify error behavior, unchanged state and
secret-free output through the console boundary.
