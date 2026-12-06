# Spec Delta

## MODIFIED Requirements

### Requirement: Default feature-first area architecture

The shared architecture SHALL default to feature-first shared business and
separate delivery areas. Shared business MUST NOT depend on delivery areas; each
delivery area MUST depend only on itself and shared business. Another architecture
MUST be explicitly declared in project rules. Unused areas MUST NOT be created
solely to satisfy the default. New console commands and classes created solely
to serve them MUST live under `Console/<Feature>/` in the consumer's source root
and namespace.

#### Scenario: Adopt the default architecture

- **WHEN** a consumer has not declared another architecture
- **THEN** applicable guidance and checks use the shared Main and Admin/Web/Console/Api area convention with additional named areas when needed
- **AND** source root and namespace belong to that consumer rather than to the first adopter

#### Scenario: Add a command and its implementation

- **WHEN** a consumer following the default layout adds a command and new services, components or other classes solely to support it
- **THEN** the guidance places the command and its supporting classes in `Console/<Feature>/` under the consumer's source root and namespace
- **AND** the rule covers new classes reached indirectly through console-only collaborators

#### Scenario: Share a component among console commands

- **WHEN** a new component serves multiple commands in a feature and its use is confined to console delivery
- **THEN** the guidance places the component in `Console/<Feature>/` for those commands to share

#### Scenario: Delegate to shared business code

- **WHEN** a command needs an existing shared business operation or an operation used across delivery areas
- **THEN** the guidance places the shared operation in `Main/<Feature>/` and directs the command or its console collaborator to call it from `Console`
- **AND** classes dedicated to console input, orchestration or output stay in `Console/<Feature>/`

#### Scenario: Discover the console placement rule

- **WHEN** an agent or developer consults the installed Laravel console guidance
- **THEN** it links to the placement rule and its example in the shared architecture standard

#### Scenario: Declare an alternative architecture

- **WHEN** project rules explicitly declare another structure and dependency policy
- **THEN** its adapter applies that policy instead of the default area checks
- **AND** unrelated standards remain applicable without editing shared resources

#### Scenario: Preserve an existing application on installation

- **WHEN** an existing application installs the toolkit
- **THEN** installation does not move files or generate empty delivery areas
- **AND** the developer must adopt the default or explicitly record the existing alternative before architecture verification can pass
