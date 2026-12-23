# Spec Delta

## ADDED Requirements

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
