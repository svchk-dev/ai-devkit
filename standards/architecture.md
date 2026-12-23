# Consumer architecture default

This describes sites and packages that adopt the devkit. The toolkit's internal
tooling directories have their own documented architecture.

Use feature-first areas under the consumer's source root and namespace:

```text
Main/<Feature>/          Shared business rules, persistence and neutral contracts
Admin/<Feature>/         Administrative delivery
Web/<Feature>/           Public web delivery
Console/<Feature>/       Console delivery
Api/V<major>/<Feature>/  Independently versioned integration delivery
<AdditionalArea>/<Feature>/  Another actual delivery boundary when needed
```

An application may use `app/` and `App`; a package may use `src/` and its own
namespace. Main depends only on Main within the project. Each delivery area
depends on itself and Main. An explicit composition root may wire areas; business
logic does not belong in that root. Rules apply to imports, annotations,
inheritance, attributes, class strings and runtime/container resolution too.

Additional named areas are allowed when there is an actual consumer. OtherDomains
is not a mandatory folder. Create no empty future Api/area/role directories.

Service entry points live directly in their feature component, without a Services
subdirectory. Keep useful Models, ViewModels, Snapshots, Contexts, Inputs, Results,
Repositories and other role groups. Collocated specialized contracts can be useful;
neither an interface nor a facade per service is required. Prefer a useful main
entry point without pass-through APIs that hide supported collaborators.

Existing projects are not silently restructured by installation. To use another
architecture, explicitly record the layout/dependency policy in local rules and
reference it from the adapter's architecture override with its check command.
This replaces architecture defaults, not unrelated engineering standards. Keep
product-specific feature restrictions in the consumer's own architecture checks.

## HTTP clients and features

Choose by who deploys the client and when its contract can change. An
independent integration uses `/api/v{major}/`. Match the lowercase URL major
to the directory and namespace, for example `/api/v1/` to `Api/V1/` and
`Api\V1`. Keep common registration and authentication outside the majors.
Create only the versions and features in use.

The site's own same-origin browser client uses unversioned `/rest-api/`.
Keep its operations in `Web/<Feature>/Controllers/Rest`, with matching
`Requests/Rest` and `Responses/Rest` in that feature. Prefix all three
class names with `Rest`. Keep HTML navigation in ordinary Web controllers.
Both API families can return JSON. Give each its own action and contract
instead of switching clients inside a controller.

For example, these files serve the [three catalog routes](laravel.md#integration-and-frontend-routes)
under the consumer's configured PSR-4 source root.

```text
Api/ApiServiceProvider.php
Api/Access/Middleware/AuthenticateClient.php
Api/Access/VerifiedClient.php
Api/V1/Catalog/Controllers/ProductController.php
Api/V1/Catalog/Requests/ProductRequest.php
Api/V1/Catalog/Responses/ProductResponse.php
Web/Catalog/Controllers/CatalogController.php
Web/Catalog/Controllers/Rest/RestProductListController.php
Web/Catalog/Requests/Rest/RestProductListRequest.php
Web/Catalog/Responses/Rest/RestProductListResponse.php
Main/Catalog/Models/Product.php
Main/Catalog/ProductService.php
```

| Route name | Application (`App` in `app/`) | Package (`Example\Library` in `src/`) |
| --- | --- | --- |
| `api.v1.products.show` | `App\Api\V1\Catalog\Controllers\ProductController` | `Example\Library\Api\V1\Catalog\Controllers\ProductController` |
| `rest.products.index` | `App\Web\Catalog\Controllers\Rest\RestProductListController` | `Example\Library\Web\Catalog\Controllers\Rest\RestProductListController` |
| `products.index` | `App\Web\Catalog\Controllers\CatalogController@index` | `Example\Library\Web\Catalog\Controllers\CatalogController@index` |

Both areas can call `Main\Catalog\ProductService` directly. Keep publication,
ownership and other business checks there, including on cache hits. Main
accepts domain inputs and has no dependency on either HTTP contract. Web and
Api never import each other's transport types. Converting a result to a
response needs no event.

Apply the project's actual roots, namespace and documented architecture
override. Installation and sync deliver guidance only. They leave existing
classes, routes and public contracts in place.

## Console commands and supporting classes

Place new commands and the classes created solely to support them in
`Console/<Feature>/` under the consumer's source root and namespace. This
includes services, components and other types used directly by a command or
through its console collaborators. A component shared by several commands
belongs to `Console` when all its consumers serve console delivery.
Use the consumer's command registration mechanism for the feature directory.

Place shared business operations and neutral contracts in `Main/<Feature>/`.
Call them from the command or its console service. Use the class's responsibility
and actual callers to choose its owning area.

An inventory export in a Laravel application with the `App` namespace can use
this layout under `app/`.

```text
Console/Inventory/
    ExportInventoryCommand.php
    PreviewInventoryExportCommand.php
    InventoryExportService.php
    InventoryCsvFormatter.php
Main/Inventory/
    InventorySnapshotService.php
```

Both commands call `App\Console\Inventory\InventoryExportService`, which uses
the console feature's CSV formatter. The export service and a web caller both
use `App\Main\Inventory\InventorySnapshotService` to read inventory. Apply the
same placement under the configured source root and namespace in a package.
Follow the consumer's declared layout when an architecture override applies.
