# Verification evidence

## Package resolution

Compared complete locks against the [reviewed inventory](design.md#resolution-targets).
The standalone Composer lock matched all 102 packages. The two application locks
matched 97 packages each, and the package host matched 135. Shared source or
distribution references agreed across profiles. The counts exclude the synthetic
AI Devkit artifact. Laravel 13.49.0 replaced `illuminate/support` at its own
version in the package profile. The standalone runtime set contained PHPStan
2.4.1 and Symfony Process 8.2.2. Strict Composer validation and locked audits
passed under the existing and incoming toolchains.

The npm lock matched 61 exact package paths and versions, all with integrity
metadata. A clean install with npm 12.2.3 and the explicit lock audit reported
zero vulnerabilities. The `skills` package resolved `tar` 8.2.0 and listed the
expected file and size from a known archive without modifying it.

## Local verification

- Clean development and runtime-only installs passed `composer check-platform-reqs`
  on PHP 8.5.11 with Composer 2.10.3 and PHP 8.6.1 with Composer 2.11.4. Reinstalls
  preserved the lock. Consumer acceptance passed on both PHP versions, including
  discovery, deliberate violations, upgrades, saved-lock restoration, removal,
  and the runtime-only HTTP probe.
- `make setup` preserved the Composer and npm locks. `make check` passed in an
  isolated checkout of the same implementation on Node 26.11.1 and PHP 8.5.11,
  with 13 PHP tests, 41 assertions, and 126 Node tests. The `full`, `consumers`,
  `conventions`, and `docs` receipts passed there. A checkout-local attempt
  encountered transient sandbox paths and a recursive watcher error during
  fixture replacement. The isolated runner used the same toolkit identity and
  kept its source separate from the changing fixture directories.
- OpenSpec 2.4.2 listed both changes, returned status and apply instructions,
  and passed strict validation on the two main specifications and both changes.
  A disposable project exercised scaffolding, validation and archiving. A
  generator refresh had no pending changes. Composer export settings and a
  synthetic archive excluded generated skills and installed dependencies.
- Documentation checks accepted the generator's reference files without a
  terminal newline and continued to reject a missing newline in maintained
  documentation, CRLF and broken links.

## Client coverage

The initial `make agent-rehearsal` reported incomplete before the source
checkout's project-local hooks were activated. After all seven definitions were
trusted, Codex CLI 0.166.0-alpha.6 observed startup, resume, compaction, native
patch and Bash hooks, independent reviewer completion, Stop and interruption.
`make agent-rehearsal` and the tooling profile's compatibility receipt passed
with no missing coverage. The disposable probes used the completed dependency
and standalone platform changes together.

Independent review confirmed the package inventories, isolation of consumer
profiles, generated resource provenance, and local verification results. No
blocking findings were reported for the reviewed source changes.
