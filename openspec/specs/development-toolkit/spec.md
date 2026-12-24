# development-toolkit Specification

## Purpose

Provide independently versioned engineering guidance and development tools that
Laravel applications and packages can adopt without another product's domain.

## Requirements

### Requirement: Reproducible development-only installation

The toolkit SHALL support explicit versioned installation as a project's
development dependency. Locked installation MUST reproduce the selected toolkit
without installing another product or changing application behavior. Runtime-only
consumer installation MUST remain independent of the toolkit.

#### Scenario: Install into an unrelated Laravel application

- **WHEN** a supported Laravel application installs the toolkit for development
- **THEN** its selected tooling is available without another product dependency or product-domain configuration
- **AND** no application records, routes, authentication defaults or deployment settings are changed

#### Scenario: Reinstall locked dependencies

- **WHEN** a project repeats installation from its committed dependency lock
- **THEN** it receives the same resolved toolkit version and selected resources
- **AND** no floating remote instructions are fetched as an implicit update

#### Scenario: Install application runtime dependencies only

- **WHEN** the application is installed without development dependencies
- **THEN** its normal runtime requires no toolkit, local agent configuration or development-tool service

### Requirement: Independent source checkout verification

The toolkit's locked development install SHALL support its own diagnostics,
formatting, analysis and tests without requiring tools used only by independent
consumers. Consumer verification MUST continue to exercise selected integrations
with the dependencies installed in each consumer.

#### Scenario: Check the toolkit from source

- **WHEN** a contributor installs the checkout's locked dependencies
- **THEN** the root install omits Deptrac, Larastan, Boost and Testbench
- **AND** `doctor` accepts the checkout with its `src` root and custom architecture
- **AND** the existing checks can run against real Laravel framework contracts

#### Scenario: Verify integrations in independent consumers

- **WHEN** the checkout runs consumer acceptance without those root tools
- **THEN** the application exercises Boost discovery and Deptrac area checks
- **AND** a package selecting `laravel-package` still needs its own Testbench host
- **AND** a missing host produces an actionable diagnostic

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

### Requirement: Repeatable standalone verification platform

The toolkit SHALL build its PHP verification environment from reviewed immutable inputs and use a consistent Node and npm toolchain locally and in CI. The source checks and generated consumer checks MUST use the same selected PHP and Composer releases without introducing application infrastructure.

#### Scenario: Prepare and verify a checkout

- **WHEN** a maintainer builds the standalone image from a clean checkout and runs the source and consumer suites
- **THEN** the CLI, extensions, Composer, analysis target and host tools match the reviewed baseline
- **AND** application and package fixtures run without a database service, a host PHP installation or a private project dependency

#### Scenario: Reject an incompatible verification environment

- **WHEN** the effective image is stale, a platform is unavailable or a required extension or tool version is missing
- **THEN** verification identifies the affected prerequisite and withholds acceptance without relaxing package platform checks or claiming wider runtime support

### Requirement: Explicit and independent integration profiles

The toolkit SHALL separate common engineering policy from optional integration
profiles. Applications and packages MUST select their own paths, commands and
extensions. Unselected integrations MUST NOT impose their dependencies, product
structure or workflow requirements.

#### Scenario: Use the application profile

- **WHEN** a project selects common Laravel application tooling without package-host or specification tooling
- **THEN** quality checks use its application paths and declared commands
- **AND** no package Workbench or OpenSpec project is required and the shared architecture default remains explicitly overridable

#### Scenario: Use a package or optional integration profile

- **WHEN** a project explicitly selects a supported package, administrative UI, specification or agent integration
- **THEN** the integration uses its declared prerequisites and local adapter
- **AND** missing or incompatible prerequisites are reported rather than silently skipped

### Requirement: Discoverable shared standards and local policy

Consumers SHALL have a documented entry point to applicable shared standards and
their own rules. Shared resources MUST identify their source version and owner.
Local additions and explicit exceptions MUST remain distinguishable from shared
defaults without editing the installed toolkit.

#### Scenario: Resolve an affected concern

- **WHEN** an agent or developer follows the consumer's instructions for an affected path
- **THEN** the applicable common rules, selected profile and local requirements are discoverable
- **AND** the shared defaults contain no first-adopter business invariants

#### Scenario: Declare a local exception

- **WHEN** a consumer needs an explicit exception to a shared default
- **THEN** its adapter or local guidance records the exception and rationale
- **AND** unrelated shared rules and that consumer's own mandatory requirements remain applicable

### Requirement: Executable quality integrations

The toolkit SHALL provide reusable formatting, type-analysis and objective
convention integrations. They MUST respect configured source roots, supported
language versions and framework contracts. Failed checks MUST identify the
applicable rule and source location without rewriting files in verification mode.

#### Scenario: Check supported source

- **WHEN** a consumer runs its selected read-only quality checks
- **THEN** violations produce a failing result with actionable diagnostics
- **AND** generated dependencies and excluded applied migrations remain unchanged

#### Scenario: Preserve an external callback contract

- **WHEN** a dependency argument name is required by a supported external contract
- **THEN** the checker preserves that contract rather than demanding a breaking rename

### Requirement: Safe managed resource lifecycle

Resource installation, update and removal SHALL operate only on explicitly
managed files or regions. Conflicting ownership and locally edited managed output
MUST be detected before replacement. Failed preparation MUST preserve the prior
usable files and MUST NOT report successful synchronization.

#### Scenario: Prepare a single-file installation

- **WHEN** a project installs the toolkit and runs its explicit sync command with no legacy adapter
- **THEN** the only generated project file is the `.devkit` JSON file
- **AND** shared standards, skills and optional hook definitions remain in the installed toolkit

#### Scenario: Refresh a single-file installation

- **WHEN** the project updates the toolkit and runs sync again
- **THEN** toolkit metadata is refreshed in `.devkit` while local settings are preserved
- **AND** the toolkit does not activate or trust hook definitions automatically

#### Scenario: Install or refresh twice

- **WHEN** the same selected resources are prepared repeatedly without changed inputs
- **THEN** the resulting output is identical and duplicate instructions or skills are not created
- **AND** host-owned instructions, configuration, secrets and local rules retain their content

#### Scenario: Detect a conflict before replacement

- **WHEN** a managed target was edited locally or belongs to another generator
- **THEN** preparation identifies the conflict and fails before replacing existing managed output
- **AND** a partial new state is not reported as a successful update

#### Scenario: Remove a selected integration

- **WHEN** a consumer explicitly removes an integration
- **THEN** only its unchanged managed resources are removed
- **AND** local additions and resources owned by other tools remain available

### Requirement: Preserve upstream resource ownership

The toolkit SHALL integrate with upstream-generated guidance and skills without
silently forking them or competing for the same installed target. Custom resources
MUST have explicit ownership and retain required attribution and license notices.

#### Scenario: Refresh upstream tooling

- **WHEN** a consumer refreshes its upstream-generated resources
- **THEN** toolkit-owned resources and local instructions retain their declared ownership
- **AND** overlapping targets are reported rather than chosen by accidental write order

### Requirement: Reviewable version transitions

Toolkit updates SHALL expose the changed standards, profiles and generated
resources for review. Compatibility and adoption steps MUST be documented.
Returning to a saved supported version MUST restore its tooling and unchanged
managed resources without resetting application data or local policy.

#### Scenario: Adopt and return from an update

- **WHEN** a consumer updates the selected toolkit and later restores its saved dependency set
- **THEN** checks and managed resources correspond to the selected version on each transition
- **AND** local configuration, domain rules and application data remain intact

### Requirement: Explicit update to the latest stable toolkit version

AI Devkit SHALL distribute the `devkit-update-to-actual-version` skill through Codex
and Boost. An explicit invocation in a consumer SHALL resolve the highest
official stable AI Devkit version, verify that Composer can install that exact
release and prepare a verified update using the consumer's own tooling.

#### Scenario: Discover the packaged skills

- **WHEN** Codex scans the released plugin or Boost scans the installed Composer package
- **THEN** both workflows are available under their `devkit-` skill names
- **AND** each packaged directory matches the name declared by its skill

#### Scenario: Select a packaged skill in Codex

- **WHEN** the Codex skill picker lists the two packaged workflows
- **THEN** both display names begin with the AI Devkit prefix

#### Scenario: Adopt the latest stable release

- **WHEN** a consumer explicitly invokes the skill with an older version locked and the latest stable release can be installed
- **THEN** the workflow updates the root development dependency as needed and verifies that Composer locked and installed the exact official release
- **AND** the workflow synchronizes and verifies managed Devkit metadata, preserves local settings and reviews any necessary dependency changes

#### Scenario: Already current

- **WHEN** the latest stable release and managed metadata are already current and there is no pending update to publish
- **THEN** the workflow reports the current version without creating a commit, bumping the consumer version or pushing

#### Scenario: Latest release cannot be verified or installed

- **WHEN** the official version or source cannot be verified, the exact release is unavailable to Composer, or resolution, sync or required checks fail
- **THEN** the workflow reports the specific blocker and leaves the update unpublished
- **AND** retries retain pre-existing work and avoid silently selecting an older release or a prerelease

### Requirement: Scoped publication of a toolkit update

AI Devkit SHALL distribute the `devkit-openspec-push-changes` skill through
Codex and Boost. An explicit update invocation SHALL pass the verified
dependency update to `devkit-openspec-push-changes` with the update as the
entire publication scope.
The publication skill SHALL honor the consumer's verification, versioning and
authorization rules and publish only work within that scope.

#### Scenario: Publish without a consumer specification change

- **WHEN** a verified update is ready to publish and the consumer has an unrelated active OpenSpec change or has no OpenSpec setup
- **THEN** publication checks, commits and pushes the update and any consumer version change required by its release policy
- **AND** the workflow leaves consumer OpenSpec initialization, change selection, sync and archiving outside this scope and verifies the resulting remote ref

#### Scenario: Respect other work on the branch

- **WHEN** the branch, index or working tree contains work outside the update's scope, including unrelated edits in a file the update needs to change
- **THEN** the workflow preserves that work and commits only the verified update content
- **AND** if the changes cannot be isolated safely, the intended push would include unrelated commits, or the destination is ambiguous, the workflow pauses publication and reports the reason

#### Scenario: Mention or inspect the skill

- **WHEN** a user mentions or inspects the skill without requesting its execution
- **THEN** the workflow leaves dependencies and remote refs untouched

### Requirement: Public distribution readiness

A public toolkit candidate SHALL have explicit licensing, recorded third-party
provenance and a reviewed publication file set. Credentials, private procedures,
proprietary implementation and agent state MUST be excluded. Public visibility
discussion MUST NOT itself trigger remote creation or publication. AI Devkit's
repository and release materials SHALL use project-neutral content and exclude
the identities of actual or planned consumer and companion projects.

#### Scenario: Assess a public candidate

- **WHEN** a release candidate is prepared for public distribution
- **THEN** its included files and history are checked for confidentiality and redistribution rights
- **AND** unresolved licensing or confidentiality findings prevent publication readiness

#### Scenario: Discuss public distribution

- **WHEN** public hosting or package distribution is discussed without an instruction to publish
- **THEN** work remains local and no remote repository, package registration or release is created

#### Scenario: Author or review repository content

- **WHEN** an author or reviewer uses context from a consumer or companion project
- **THEN** repository paths and content, including specs, archives, examples, fixtures, comments and metadata, use neutral equivalents for project names, package identifiers, namespaces, links and private details
- **AND** public commits and release text apply the same rule while preserving necessary upstream attribution and public dependency references
- **AND** authoring guidance and verification evidence describe the rule and any findings without reproducing protected identifiers

### Requirement: Agent-led toolkit versioning

Repository agent instructions SHALL direct the agent to establish release impact
from the full unreleased package diff and to maintain the changelog. Composer
versions SHALL come from immutable annotated semantic version tags.

#### Scenario: Publish package-impacting updates

- **WHEN** the owner authorizes a maintainer push that includes a package release
- **THEN** the agent selects the smallest compatible unused version from the remote tag baseline and full unreleased change set
- **AND** the agent verifies the exact public candidate, creates and pushes its annotated tag and checks a fresh locked Composer install without requesting a separate tag action

#### Scenario: Maintain the repository without publishing a new version

- **WHEN** the agent only prepares work locally, is authorized for a branch-only push, or finds that the unreleased changes have no package impact
- **THEN** the agent retains pending release notes where relevant and creates no new release tag

#### Scenario: Fail a release gate

- **WHEN** required evidence fails, the source changes, or a conflicting tag exists
- **THEN** the agent stops the affected release and preserves every published tag
- **AND** a post-tag failure is reported with the published source identity and failed check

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

### Requirement: Choose an HTTP contract by its client

The toolkit SHALL distinguish independently versioned integration clients, same-origin frontend REST clients and ordinary HTML navigation in its Laravel guidance. The guidance MUST retain configured application and package roots, domain boundaries and explicit consumer overrides.

#### Scenario: Two clients use the same business operation

- **WHEN** a server integration and a browser both need a feature
- **THEN** the examples expose separate named routes and transport types for each client
- **AND** shared business policy stays in the common domain without either delivery area depending on the other

#### Scenario: A consumer adopts updated guidance

- **WHEN** a project installs or refreshes the toolkit
- **THEN** the rules are discoverable through the installed standards
- **AND** the update does not move consumer classes, change existing contracts or register routes

### Requirement: Versioned integration operations

The toolkit SHALL map each integration major to its URL, namespace and directory. Each operation MUST declare its own request and response types. The guidance SHALL distinguish automatic client authentication and throttling from operation authorization, input validation and business policy.

#### Scenario: A bodyless read is added to version one

- **WHEN** an author follows the integration example for a GET under `/api/v1/`
- **THEN** the controller, request and response share a feature under `Api/V1`
- **AND** shared middleware runs automatically before the request checks the capability from trusted identity data
- **AND** the response limits fields, headers and errors to the documented contract

#### Scenario: An integration changes incompatibly

- **WHEN** an operation needs a breaking contract
- **THEN** the guidance gives it a separate major and operation types, keeps the supported earlier version intact and shares version-independent access checks

#### Scenario: Untrusted or revoked access

- **WHEN** a protected operation receives invalid credentials, a browser session alone, a revoked credential or a forged capability
- **THEN** the guidance requires denial without disclosing credentials or treating client input as authority
- **AND** it includes tests for denial, throttling and unavailable dependencies

### Requirement: Feature-local frontend REST operations

The toolkit SHALL place unversioned `/rest-api/` controllers in `Web/<Feature>/Controllers/Rest` alongside the feature's document controllers. Each operation MUST use a `Rest`-prefixed controller and its own matching request and response. The guidance SHALL cover resource semantics, browser protections and explicit response contracts.

#### Scenario: A document gains a scripted collection

- **WHEN** an author adds filtering or pagination to a feature
- **THEN** the example keeps document rendering separate, generates same-origin URLs and uses safe reads with explicit query inputs
- **AND** it specifies the response representation, status and failure behavior without requiring a server credential

#### Scenario: The frontend changes state

- **WHEN** an author adds a write
- **THEN** the guidance selects the HTTP method by intent and covers idempotence, authorization, CSRF for session writes and explicit success and failure responses
- **AND** any native form redirect or empty response is separately documented and tested

#### Scenario: Routes are reviewed

- **WHEN** a reviewer checks either API family
- **THEN** the guidance calls for verifying path, name, method, action and middleware with and without route caching
- **AND** checks cover unsupported methods, host collisions and the absence of accidental operations

### Requirement: Classify rule changes by their canonical owner

Agents using the toolkit SHALL identify the owner of a proposed instruction
before recording it. Reusable engineering defaults and optional-integration
practices MUST be proposed or changed in the toolkit source repository;
consumer-specific business rules and intentional exceptions MUST remain local.
Agents MUST NOT silently compensate for a missing shared rule by creating a
second maintained consumer copy, or edit installed/generated toolkit resources.

#### Scenario: Discover a reusable engineering rule

- **WHEN** work in a consumer reveals a practice applicable to independent Laravel projects
- **THEN** the agent identifies AI Devkit as its canonical owner and explains that classification
- **AND** changes its authorized source checkout or prepares an upstream change proposal if source access is unavailable
- **AND** adoption uses an explicit dependency/resource update rather than a silent local rule

#### Scenario: Discover a consumer-specific rule

- **WHEN** an instruction describes product behavior, environment policy or an intentional project exception
- **THEN** the agent records it in consumer-owned rules with its scope and rationale
- **AND** no product identity, business invariant or private operational detail is introduced into toolkit resources

#### Scenario: Use the toolkit outside its author's projects

- **WHEN** an unrelated project inspects or adopts the distributed toolkit
- **THEN** guidance and tooling require no knowledge of existing or planned private projects
- **AND** examples, metadata and distributed resources contain no private project identities or access procedures

### Requirement: Single-file quality command execution

AI Devkit SHALL expose package-owned Pint and PHPStan commands that read
project settings from `.devkit` and use the installed shared defaults.

#### Scenario: Format or analyse a consumer through the installed toolkit

- **WHEN** a consumer invokes the selected quality command with local settings in `.devkit`
- **THEN** the command applies shared defaults and declared local settings and paths
- **AND** it reports the actual tool exit status and removes temporary configuration
- **AND** it creates no maintained project launcher or configuration copy

#### Scenario: Use consumer container tooling

- **WHEN** a consumer supplies an argv prefix for its PHP execution environment
- **THEN** the package passes the tool and temporary configuration as arguments to that environment
- **AND** a missing required tool or invalid path produces an actionable failure

### Requirement: Explicit use of method results and guards

The coding standard SHALL require callers to use the result of a PHP method
whose purpose is to supply a value. Validation-only callers MUST call an
explicitly named guard. The scoped convention command SHALL diagnose standalone
instance and static calls that discard an explicitly required return value.

#### Scenario: Validate without using a value

- **WHEN** code needs only to validate the value that a method reads and returns
- **THEN** the coding standard directs it to an explicitly named validation method

#### Scenario: Discard an explicitly required method result

- **WHEN** a scoped check reaches a resolvable method call that discards a result marked with `#[\NoDiscard]` without an explicit void cast
- **THEN** convention diagnostics identify the call site
- **AND** a new violation fails the check required for Codex completion when the verification profile includes conventions

#### Scenario: Use a value or invoke a side effect

- **WHEN** a caller consumes the returned value, invokes a void guard, or invokes a command with an optional result
- **THEN** the required-method-result check produces no diagnostic for that call

### Requirement: Clear identifier names

The shared coding standard SHALL require new and renamed method, class and
variable identifiers to use familiar, accurate terms that convey meaning at the
point of use. It SHALL prefer established project, language and framework terms
when they describe the same concept and preserve external naming contracts and
documented local exceptions.

#### Scenario: Name a query and a state change

- **WHEN** one method reads whether the cache is unavailable and another attempts to record that state and reports whether the attempt succeeded
- **THEN** the standard directs the author to a predicate such as `isCacheUnavailable()` and an action such as `tryMarkCacheUnavailable()`

#### Scenario: Name a class and a variable for their roles

- **WHEN** a new class renders invoices as PDFs and a variable holds the invoice total in cents
- **THEN** the standard directs the author to names that identify the responsibility and value, such as `InvoicePdfRenderer` and `$invoiceTotalInCents`

#### Scenario: Follow an established naming contract

- **WHEN** a name follows an external callback or API contract, or a documented local exception applies
- **THEN** the standard directs the author to follow that contract or exception

### Requirement: Guidance for choosing DTOs and typed operation contexts

The shared coding standard SHALL give authors and reviewers explicit criteria
for preferring a feature-local DTO or a typed operation context in new or
materially changed PHP code. The criteria SHALL reflect the meaning and use of
the values and preserve required framework and public contracts.

#### Scenario: Assemble or return a structured internal record

- **WHEN** a function, method or callback assembles or returns a set of named fields that consumers read as one internal record, such as a preview with metadata and attachments
- **THEN** the standard recommends a role-named DTO with typed properties and a typed return when the record is returned, and prefers immutable properties for results
- **AND** it calls out large fixed-key associative arrays as a cue to review the contract, including when the array shape is documented

#### Scenario: Pass operation settings together

- **WHEN** related environment settings travel together as arguments through rendering or another operation
- **THEN** the standard recommends passing one explicitly typed context parameter for the related settings
- **AND** it keeps the main inputs, unrelated values and service dependencies explicit

#### Scenario: Keep a natural type or required payload shape

- **WHEN** code uses a simple scalar, natural list or map, model, collection, or an array shape required by a framework or public contract
- **THEN** the standard directs the author to use the natural or required type, adapting from a typed internal object at the boundary when needed

#### Scenario: Apply the recommendation to code under review

- **WHEN** an author or reviewer encounters a large associative record or a long parameter list in new or materially changed code
- **THEN** the standard directs them to assess which values belong together and what role they play
- **AND** it includes project-neutral PHP examples of a DTO result and an explicitly passed operation context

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

### Requirement: Test selection for simple class and method renames

The shared testing standard SHALL direct agents to skip the full suite for
renames of classes, methods or both when the task changes only names and their
references, preserving logic and supported contracts. Agents SHALL inspect the
diff and affected references. By default they SHALL run no tests. Only a
concrete critical risk warrants focused tests of the affected functionality.

#### Scenario: Rename a class and its file

- **WHEN** a class, its matching file, imports, type hints and registrations change together and still resolve to the same implementation
- **THEN** the agent checks the class location and searches for missed references
- **AND** the agent runs no tests when those checks settle the risk

#### Scenario: Rename a method and its callers

- **WHEN** a method and its direct callers change names without changing inputs, outputs, visibility, side effects or supported contracts
- **THEN** the agent checks declarations and call sites without running the test suite

#### Scenario: Confirm a critical indirect call

- **WHEN** a renamed method is registered by name as an authorization callback and ordinary reference checks cannot establish that the framework still invokes it
- **THEN** the agent may run only the tests exercising the affected authorization path
- **AND** the agent identifies the risk and reports the selected tests and their actual results

#### Scenario: A rename also changes behavior or breaks a contract

- **WHEN** the task also changes a condition, alters a return value or removes a name that external callers rely on
- **THEN** ordinary project verification applies even if the change was described as a rename
