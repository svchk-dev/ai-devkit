# Spec Delta

## ADDED Requirements

### Requirement: Feature-first JavaScript architecture guidance

AI Devkit SHALL provide discoverable shared guidance for organizing new and
materially changed consumer JavaScript by feature. The guidance SHALL define
how focused components and modules expose their responsibilities and dependencies
and respect the consumer's framework contracts and documented local exceptions.

#### Scenario: Build a feature with independent responsibilities

- **WHEN** a JavaScript feature combines presentation, application behavior and external I/O with distinct responsibilities
- **THEN** the standard directs the author to keep related code with the feature and use focused components or modules for those responsibilities
- **AND** it directs the author to make dependencies explicit, keep feature initialization focused on wiring, and expose only the interfaces callers use

#### Scenario: Work within an established project

- **WHEN** a consumer adds or materially changes JavaScript in an existing module system, framework or documented local layout
- **THEN** the standard applies within the affected scope and uses the applicable local layout and framework contracts
- **AND** a small feature can stay in one cohesive module until it has independent responsibilities to separate

#### Scenario: Discover and review the guidance

- **WHEN** an author or independent reviewer opens the installed toolkit guidance for a consumer JavaScript task
- **THEN** the general coding guidance and standards index lead to the shared JavaScript standard
- **AND** the standard gives criteria for assessing feature placement, component responsibility, dependencies and state ownership in the changed code

### Requirement: Explicit JavaScript state and lifecycle ownership

The shared JavaScript guidance SHALL prefer an object or class for a cohesive
responsibility that owns mutable state or a lifecycle. It SHALL retain functions
for simple standalone operations and recognize framework-native mechanisms that
provide explicit ownership of state and lifecycle.

#### Scenario: Manage stateful feature instances

- **WHEN** multiple instances of a JavaScript component can track their own state, schedule work or manage resources
- **THEN** the standard directs the author to give each instance an explicit owner for its state and related operations
- **AND** it calls for cleanup of owned listeners, timers, subscriptions or pending work at the applicable lifecycle boundary

#### Scenario: Implement a simple standalone operation

- **WHEN** a calculation, transformation or callback can do its job without owning state or a lifecycle
- **THEN** the standard directs the author to use a focused function with explicit inputs and dependencies

#### Scenario: Follow a framework's component contract

- **WHEN** a project uses a framework that defines state and lifecycle through its own components, stores or hooks
- **THEN** the standard directs the author to use those mechanisms where they own the responsibility and keep the owner identifiable to reviewers
