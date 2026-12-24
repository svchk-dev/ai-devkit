# Development toolkit

## ADDED Requirements

### Requirement: Repeatable standalone verification platform

The toolkit SHALL build its PHP verification environment from reviewed immutable inputs and use a consistent Node and npm toolchain locally and in CI. The source checks and generated consumer checks MUST use the same selected PHP and Composer releases without introducing application infrastructure.

#### Scenario: Prepare and verify a checkout

- **WHEN** a maintainer builds the standalone image from a clean checkout and runs the source and consumer suites
- **THEN** the CLI, extensions, Composer, analysis target and host tools match the reviewed baseline
- **AND** application and package fixtures run without a database service, a host PHP installation or a private project dependency

#### Scenario: Reject an incompatible verification environment

- **WHEN** the effective image is stale, a platform is unavailable or a required extension or tool version is missing
- **THEN** verification identifies the affected prerequisite and withholds acceptance without relaxing package platform checks or claiming wider runtime support
