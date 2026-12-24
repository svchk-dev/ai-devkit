# Design

## Context

The root selects Laravel 13.44.1, Pint 1.32.1 and PHPUnit 13.4.4. `tests/Consumer/run.mjs` builds distinct manifests at runtime with separate pins. `package.json` uses OpenSpec 1.14.3 and the recorded generator provenance refers to that release.

## Goals / Non-Goals

Reproduce the reviewed runtime, quality and local CLI versions in exactly the profiles that consume them. Retain synthetic archive identities, independent consumer policies and the public toolkit boundary. No application-specific package, plugin installation, publication or new shared skill is needed.

## Decisions

### Select a reproducible graph

Use the 2026-12-24 version inventories below for this run. They are resolution targets from [Packagist](https://packagist.org/) and the [npm registry](https://registry.npmjs.org/), not evidence of installed packages or successful runtime tests. Independent metadata solves can pick different releases on different days. Compare names and exact normalized versions in every applicable lock, including transitive and development dependencies. Check source references and npm integrity. Account for removals, new packages, bundled dependencies and platform-specific entries. Do not add absent packages just to make graphs equal. A newly incompatible, unsafe or unavailable target requires an explicit coordinated revision before acceptance.

Refresh complete graphs through their package managers. Use temporary solver constraints for transitive alignment where necessary, preserving public compatibility ranges and the distinction between direct and indirect dependencies. Do not hand-edit resolved lock records or force incompatible peers. Record actual conflicts and reverse dependencies. Reinstall from locks with clean caches where practical and ensure the second install leaves them unchanged.

### PHP resolution

Use Laravel 13.49.0, Pint 1.33.0, PHPUnit 13.4.8 and PHPStan 2.4.1 wherever present. The [Testbench Core 11.8.1 metadata](https://repo.packagist.org/p2/orchestra/testbench-core.json) excludes PHPUnit 13.5 and above. Composer rejected 13.5.5 and selected 13.4.8 with Testbench 11.5.1. Keep this reviewed ceiling even in profiles that could independently select a newer version. Revisit the set together when the conflict clears.

The planning solve used Composer 2.11.4 with a simulated PHP platform. Check the actual extensions and runtime using `composer check-platform-reqs`. Keep the existing toolchain available for this change and verify the incoming PHP 8.6.1 platform before switching defaults in `update-docker-dependencies`. Never persist a simulated platform or skip a platform check to obtain a passing result.

### JavaScript resolution

Use OpenSpec 2.4.2 through the local CLI. It selects `skills` 1.10.1. A clean planning resolution selected `tar` 7.5.24 and reported audit findings. Constrain only `skills > tar` to 8.2.0, keep audit enabled and verify archive listing against a known fixture. The targeted resolution passed the metadata audit. It crosses a major version, so an actual CLI exercise is required. Avoid a global override or an unreviewed change to upstream resources.

Use npm 12.2.3 for resolution and target Node 26.15.1 for final platform verification. Retain the existing supported development runtime until the Docker change coordinates the manifest engine metadata and CI. Check `npm ci` and `npm audit --package-lock-only` for each graph. Preserve compatible side-by-side versions where upstream ranges differ, such as Chalk 6 for OpenSpec and Chalk 5 for Ora. Compare nested paths by parent and package when hoisting changes.

### Keep profile-specific dependencies scoped

Review the public `php`, `phpstan/phpstan` and `symfony/process` constraints. Preserve `^8.5` and compatible public ranges when tests support them. Select PHPStan 2.4.1 and Symfony Process 8.2.2 in the actual resolution. Refresh the three exact development pins and all transitives. A root-only update would miss the generated integration graphs.

In `tests/Consumer/run.mjs` select Laravel and matching `illuminate/support` 13.49.0, Pint 1.33.0, Deptrac 4.7.3, Boost 2.11.2 and, where selected, Testbench 11.5.1 and PHPUnit 13.4.8. Keep the package host distinct from both application profiles. The framework provides its matching components. Never install fixture-only tools into the standalone project or turn synthetic package versions into real releases.

### Migrate local specification tools deliberately

Check the locked 2.4.2 CLI against existing commands, schemas, archives and active changes. Refresh only generator-owned outputs through the upstream generator when required, review the diff and reconcile `docs/provenance.md` with the actual generator used. Preserve upstream licensing, plugin source ownership, project-local configuration and exported file exclusions. Avoid hand-edited copies or a global CLI requirement.

## Risks / Trade-offs

- A major CLI change may introduce stricter validation. Resolve genuine incompatibilities without discarding historical work or weakening the validation command.
- Fixture version constraints can pass in the root and fail when optional integrations load. Verify the actual generated locks and runtime-only removal paths independently.

## Migration Plan

Verify fresh install, locked reinstall and consumer recovery on the current and incoming PHP lines. Roll back matching manifests, locks and generator-owned output together and rerun the affected checks. Record actual supported versions, provenance and release impact. No external adoption or publication is part of this task.

## Resolution targets

The first column identifies the graphs that use each package. The remaining columns give its name and exact version. These are planning inputs for comparison, not additional direct requirements. Leading Composer `v` prefixes are normalized. Compare PHP against `packages` and `packages-dev` together. JavaScript entries omit the initial `node_modules/` and retain parent paths where necessary. Reconcile changes to the graph with evidence from the resolver before accepting any different version.

### Composer

D = standalone development. A = both application profiles. P = package profile. Generated consumers use the synthetic toolkit artifact, excluded from this public dependency list.

```text
DAP brick/math 1.0.0
DAP carbonphp/carbon-doctrine-types 3.2.1
AP  composer/pcre 3.4.0
AP  composer/semver 3.6.2
AP  composer/xdebug-handler 3.1.1
AP  deptrac/deptrac 4.7.3
DAP dflydev/dot-access-data 3.0.3
AP  doctrine/deprecations 1.2.0
DAP doctrine/inflector 2.1.1
DAP doctrine/lexer 3.0.3
DAP dragonmantank/cron-expression 3.6.1
DAP egulias/email-validator 4.0.5
P   fakerphp/faker 1.24.1
P   filp/whoops 2.19.5
DAP fruitcake/php-cors 1.4.0
DAP graham-campbell/result-type 1.2.0
DAP guzzlehttp/guzzle 8.8.1
DAP guzzlehttp/promises 3.2.0
DAP guzzlehttp/psr7 3.7.0
DAP guzzlehttp/uri-template 2.0.1
P   hamcrest/hamcrest-php 3.0.0
AP  jetbrains/phpstorm-stubs 2026.3
AP  laravel/boost 2.11.2
DAP laravel/framework 13.49.0
AP  laravel/mcp 1.4.0
P   laravel/pail 1.3.0
DAP laravel/pint 1.33.0
DAP laravel/prompts 0.3.29
AP  laravel/roster 1.1.1
DAP laravel/serializable-closure 2.2.0
P   laravel/tinker 3.2.0
DAP league/commonmark 2.11.4
DAP league/config 1.2.0
DAP league/flysystem 3.36.0
DAP league/flysystem-local 3.35.3
DAP league/mime-type-detection 1.17.0
DAP league/uri 7.10.1
DAP league/uri-interfaces 7.10.1
P   mockery/mockery 1.6.15
DAP monolog/monolog 3.14.0
DP  myclabs/deep-copy 1.14.0
DAP nesbot/carbon 3.16.1
DAP nette/schema 1.4.0
DAP nette/utils 4.1.6
DAP nikic/php-parser 5.10.0
P   nunomaduro/collision 8.10.0
DAP nunomaduro/termwind 2.4.1
P   orchestra/canvas 11.1.0
P   orchestra/canvas-core 11.0.0
AP  orchestra/sidekick 1.2.24
P   orchestra/testbench 11.5.1
P   orchestra/testbench-core 11.8.1
P   orchestra/workbench 11.3.2
DP  phar-io/manifest 2.0.4
DP  phar-io/version 3.2.1
AP  phpdocumentor/graphviz 2.1.0
AP  phpdocumentor/reflection-common 2.2.1
AP  phpdocumentor/type-resolver 2.1.0
DAP phpoption/phpoption 1.10.0
AP  phpstan/phpdoc-parser 2.6.1
DAP phpstan/phpstan 2.4.1
DP  phpunit/php-code-coverage 14.7.0
DP  phpunit/php-file-iterator 7.0.2
DP  phpunit/php-invoker 7.0.0
DP  phpunit/php-text-template 6.0.1
DP  phpunit/php-timer 9.0.0
DP  phpunit/phpunit 13.4.8
DAP psr/clock 1.0.0
DAP psr/container 2.0.2
DAP psr/event-dispatcher 1.0.0
DAP psr/http-client 1.0.3
DAP psr/http-factory 1.1.0
DAP psr/http-message 2.0
DAP psr/log 3.0.2
DAP psr/simple-cache 3.0.0
P   psy/psysh 0.12.24
DAP ramsey/collection 2.1.1
DAP ramsey/uuid 4.10.0
DP  sebastian/cli-parser 5.0.1
DP  sebastian/comparator 8.4.1
DP  sebastian/complexity 6.0.1
DP  sebastian/diff 9.0.2
DP  sebastian/environment 9.3.3
DP  sebastian/exporter 8.2.1
DP  sebastian/file-filter 1.0.0
DP  sebastian/git-state 1.1.0
DP  sebastian/global-state 9.0.1
DP  sebastian/lines-of-code 5.0.2
DP  sebastian/object-enumerator 8.1.0
DP  sebastian/object-reflector 6.1.0
DP  sebastian/recursion-context 8.0.1
DP  sebastian/type 7.0.2
DP  sebastian/version 7.1.0
DP  staabm/side-effects-detector 1.0.6
DAP symfony/clock 8.2.0
AP  symfony/config 8.2.2
DAP symfony/console 8.2.2
DAP symfony/css-selector 8.2.1
AP  symfony/dependency-injection 8.2.2
DAP symfony/deprecation-contracts 3.8.1
DAP symfony/error-handler 8.2.2
DAP symfony/event-dispatcher 8.2.1
DAP symfony/event-dispatcher-contracts 3.8.1
AP  symfony/filesystem 8.2.2
DAP symfony/finder 8.2.2
DAP symfony/http-foundation 8.2.2
DAP symfony/http-kernel 8.2.2
DAP symfony/mailer 8.2.2
DAP symfony/mime 8.2.2
DAP symfony/polyfill-ctype 1.37.0
DAP symfony/polyfill-deepclone 1.44.1
DAP symfony/polyfill-intl-grapheme 1.44.1
DAP symfony/polyfill-intl-idn 1.43.0
DAP symfony/polyfill-intl-normalizer 1.43.0
DAP symfony/polyfill-mbstring 1.44.1
DAP symfony/polyfill-php80 1.43.0
DAP symfony/polyfill-php82 1.43.0
AP  symfony/polyfill-php83 1.44.1
DAP symfony/polyfill-php84 1.43.0
DAP symfony/polyfill-php85 1.44.0
DAP symfony/polyfill-php86 1.44.1
DAP symfony/polyfill-time 1.42.0
DAP symfony/process 8.2.2
DAP symfony/routing 8.2.2
DAP symfony/service-contracts 3.8.1
DAP symfony/string 8.2.2
DAP symfony/translation 8.2.2
DAP symfony/translation-contracts 3.8.1
DAP symfony/uid 8.2.1
DAP symfony/var-dumper 8.2.1
AP  symfony/var-exporter 8.2.2
AP  symfony/yaml 8.2.2
DAP tijsverkoyen/css-to-inline-styles 2.4.0
DAP vlucas/phpdotenv 5.8.1
DAP voku/portable-ascii 2.1.1
```

### npm

D = local development tools.

```text
D   @fission-ai/openspec 2.4.2
D   @inquirer/ansi 2.1.2
D   @inquirer/checkbox 5.3.2
D   @inquirer/confirm 6.4.2
D   @inquirer/core 12.1.2
D   @inquirer/editor 5.5.1
D   @inquirer/expand 5.2.2
D   @inquirer/external-editor 3.1.2
D   @inquirer/figures 2.1.1
D   @inquirer/input 5.2.2
D   @inquirer/number 4.3.2
D   @inquirer/password 5.3.2
D   @inquirer/prompts 8.8.2
D   @inquirer/rawlist 5.4.2
D   @inquirer/search 4.4.2
D   @inquirer/select 5.3.2
D   @inquirer/type 4.3.2
D   ansi-regex 6.6.0
D   balanced-match 4.0.4
D   brace-expansion 5.1.6
D   chalk 6.0.1
D   chardet 2.2.1
D   cli-cursor 5.0.0
D   cli-spinners 3.4.0
D   cli-width 4.1.0
D   commander 14.0.3
D   cross-spawn 7.1.2
D   diff 9.0.0
D   fast-string-truncated-width 3.0.3
D   fast-string-width 3.0.2
D   fast-wrap-ansi 0.2.4
D   fdir 6.5.0
D   get-east-asian-width 1.7.0
D   iconv-lite 0.7.3
D   is-interactive 2.0.0
D   is-unicode-supported 2.1.0
D   isexe 2.0.0
D   log-symbols 7.0.1
D   mimic-function 5.0.1
D   mute-stream 3.0.0
D   nostics 1.4.0
D   onetime 7.0.0
D   ora 9.4.1
D   ora/node_modules/chalk 5.6.2
D   path-key 3.1.1
D   picomatch 4.0.7
D   restore-cursor 5.1.0
D   safer-buffer 2.1.2
D   shebang-command 2.0.0
D   shebang-regex 3.0.0
D   signal-exit 4.1.0
D   skills 1.10.1
D   stdin-discarder 0.3.2
D   string-width 8.3.0
D   strip-ansi 7.2.0
D   tar 8.2.0
D   tinyglobby 0.2.17
D   which 2.0.2
D   yaml 2.9.1
D   yoctocolors 2.2.0
D   zod 4.6.7
```
