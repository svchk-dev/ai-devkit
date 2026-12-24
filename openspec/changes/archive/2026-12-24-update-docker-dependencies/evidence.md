# Verification evidence

## Image and toolchain

Both published OCI tags matched the [reviewed index digests](design.md#platform-snapshot-for-2026-12-24).
The two indexes list `linux/386`, `linux/amd64`, `linux/arm/v7`, `linux/arm64/v8`,
`linux/ppc64le`, `linux/riscv64`, and `linux/s390x` in common. The build and runtime
verification used `linux/amd64`.

The previous local image was
`sha256:88f3abd780dca2c889e980fa6f381e69fca77ded4f135ada7c0b3fa`, preserved locally
as `ai-devkit-php:rollback-8.5.11-88f3abd780dc`. The final `ai-devkit-php:local`
image is `sha256:b56a37640967b9126f5dd2f766bd692b2e390e53a494a3496990c556d66f78fe`.
The default and explicit image selections ran PHP 8.6.1 with Composer 2.11.4 and
loaded mbstring, pcntl and ZIP. The PHP 8.3 probe was rejected by the installed
Composer platform check.

The image uses Debian 13.8. Packages from the signed Trixie snapshots matched
between the clean candidate and final builds. The final build requires each
APT index to load successfully. A disposable container tested with one
inaccessible additional index returned an error for that index.

| Package | Observed version |
| --- | --- |
| `git` | `1:2.47.3-0+deb13u1` |
| `unzip` | `6.0-29+deb13u1` |
| `libonig-dev` | `6.9.9-1+b1` |
| `libxml2-dev` | `2.12.7+dfsg+really2.9.14-2.1+deb13u3` |
| `libzip-dev` | `1.11.3-2` |

The host ran Node 26.15.1 and npm 12.2.3. The Node distribution matched its
official checksum. `.nvmrc`, manifest engines, lock metadata and the CI workflow
agree with the observed host toolchain. Both PHPStan configurations target `80601`.

## Installation

`make setup` completed twice with the final image, and
`make composer ARGS='check-platform-reqs --no-interaction'` passed on PHP 8.6.1.
Both installs preserved the lock checksums. The Docker change preserved every
resolved package from the preceding refresh. Only the npm lock's root engine
metadata changed. The Composer and npm audits reported zero findings for those
locks.

## Local verification

The final image passed `make check`, `make test-consumer`, `make agent-conventions`
and `make check-docs` in an isolated checkout with matching implementation inputs.
The full suite ran 13 PHP tests with 41 assertions, 126 Node tests, and strict
OpenSpec validation of the four current items. The package host and both
application profiles used the rebuilt default image. They passed analysis,
controlled-failure probes, saved-lock restoration and runtime-only verification.
Their generated package versions and source references matched the reviewed
inventory. The `full`, `consumers`, `conventions`, and `docs` receipts passed on
the final image.

Independent review found that APT could continue after a transient repository
error. After adding `--error-on=any`, the image was rebuilt, the package list
matched the prior clean candidate, and the full and consumer checks were
repeated. Independent follow-up review found no remaining implementation issues.

## Client and hosted coverage

The initial rehearsal reported incomplete before the project-local hooks were
activated. After all seven definitions were trusted, a real session in Codex CLI
0.166.0-alpha.6 observed startup, resume, compaction, a native patch, a separate
Bash write, reviewer completion, Stop and interruption. `make agent-rehearsal`
exited successfully with no missing coverage, and the tooling compatibility
receipt passed with stable inputs. GitHub Actions execution remains pending.
