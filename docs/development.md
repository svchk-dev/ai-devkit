# Development

Use Node 26.15.1, npm 12.2.3, GNU Make and Docker. The standalone image pins PHP
8.6.1 and Composer 2.11.4 by OCI index digest and installs system packages from
signed Debian Trixie snapshots dated 2026-12-24. Run `make setup` to build it and
install both locked dependency sets. `make check` runs `node bin/devkit.mjs
doctor` before formatting, type analysis, PHP tests, Node tests and
documentation/OpenSpec checks.
`make check-docs` needs only Node/npm.

Use `make composer ARGS='validate --strict'` for Composer commands. Set
`DEVKIT_PHP_IMAGE` explicitly only when rehearsing against another prepared image;
record that identity with the results. No first-adopter source tree or secret is
needed by the default image or checks. Tests own only temporary fixture paths;
they do not reset application databases or touch production storage.

This repository uses a tooling-internal architecture: PHP extensions are under
`src`, Node modules under `agent-runtime`, standards/config/resources have their
own responsibilities. The Main/Admin/Web/Console/Api default describes consumers,
not this toolkit's implementation. Generated OpenSpec skills stay generator-owned.

The standalone verification target is PHP 8.6 and Laravel 13. The Composer
package requires PHP `^8.5`. Hosted checks and publication remain pending until
they actually run. Keep work local without explicit push or publication
instructions.

The checkout uses Pint for formatting and PHPUnit for tests against real
Laravel classes and traits. Its adapter declares `src` and a custom architecture
command directly. Only the independent package fixture selects `laravel-package`
and needs Testbench. Consumer fixtures install Boost and Deptrac themselves.
The checkout runs PHPStan without Larastan.

The standalone and generated consumer graphs use Laravel 13.49.0, Pint 1.33.0,
PHPStan 2.4.1 and Symfony Process 8.2.2. The standalone checkout and package host
select PHPUnit 13.4.8 because Testbench Core 11.8.1 excludes PHPUnit 13.5 and
later. Composer advisory blocking remains enabled. Locked dependency installs
and consumer acceptance were exercised on PHP 8.5.11 and PHP 8.6.1.

Use make test-consumer for independent application/default-layout,
application/framework-native override and package-host acceptance. The suite owns
only generated tmp consumers, installs actual Composer dependencies, checks
controlled violations and Boost discovery, then rehearses synthetic immutable
archive versions, saved-lock restoration, removal and a runtime-only HTTP probe.
Its versions are fixture artifacts, not tags or published releases.
The application fixture uses Laravel's standard Composer autoload lifecycle.
No application database or external site's storage is used.

The CI definition runs the same make setup, make check and make test-consumer
commands on Ubuntu 24.04 with pinned Node/npm and the standalone PHP image.
This is the intended hosted platform, not a claim of a completed hosted run.
No workflow is triggered remotely during local preparation.

The local tooling verification profile requires full, consumers, conventions,
docs and compatibility receipts. A full local pass does not imply trusted-client
coverage. Inspect the actual inventory and report unavailable activation honestly.

## Build the Codex plugin

The marketplace installs only `plugins/ai-devkit`. Maintain its
`.codex-plugin/plugin.json` there. Edit hook code, runtime helpers, notices
and Boost skills at their original repository paths. Run
`node tooling/build-codex-plugin.mjs` after changing those inputs and commit
the refreshed copies alongside the sources. Git catalogs and index exports
install directly, without running a build.

Keep the input list limited to plugin dependencies. Remove obsolete copies
when dropping inputs. Run `make test-node` to compare the shipped tree with a
clean build and exercise the isolated entry point. Checkout metadata, local
settings and unrelated development files must stay outside the plugin.

Ship the plugin tree in both Git and Composer archives. The project adapter
records a digest that includes these files. Excluding them from either
installation would invalidate a shared adapter for the same locked release.
