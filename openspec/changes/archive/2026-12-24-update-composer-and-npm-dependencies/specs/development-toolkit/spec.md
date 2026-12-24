# Development toolkit

## ADDED Requirements

### Requirement: Coordinated source and fixture package selection

The complete PHP and JavaScript dependency refresh SHALL reproduce the reviewed versions in the standalone checkout and in each generated integration profile. Common packages MUST agree where used. The source install MUST remain independent of fixture-only integrations, and synthetic release identities MUST retain their test purpose.

#### Scenario: Verify the source and fixtures together

- **WHEN** the standalone locks are installed and the application and package fixtures are generated
- **THEN** each profile resolves the selected runtime and development tools without installing unrelated integrations
- **AND** quality checks, discovery, controlled failure detection, upgrade, saved-lock recovery and runtime-only verification continue to work

#### Scenario: Upgrade local specification tooling

- **WHEN** a clean checkout installs the new JavaScript lock and uses its local specification commands
- **THEN** existing contracts and active changes remain readable and pass strict validation, including newly scaffolded work
- **AND** development-only generated resources retain their upstream provenance and remain outside the distribution where required

#### Scenario: Reject an inconsistent resolution

- **WHEN** a fixture silently selects an older shared release, the local CLI cannot process the existing project or a required audit has an unresolved finding
- **THEN** verification reports the failing graph and dependency without accepting the refresh, disabling checks or changing a consumer's local configuration
