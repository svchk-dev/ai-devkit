# Agent Development Workflow Spec Delta

## ADDED Requirements

### Requirement: Review the meaning of changed identifier names

Independent reviewers SHALL assess new and renamed identifiers in the owned
change against the coding standard, the implementation and relevant uses. A
confirmed violation MUST identify the source location, the meaning implied by the
name, its actual behavior, responsibility or value, and a suggested correction.
When the trusted Codex `Stop` hook enforces review, such a finding MUST prevent
successful completion until a current independent review passes.

#### Scenario: Find a misleading name

- **WHEN** a new cache predicate is named like an action and its callers use its result to test whether the cache is unavailable
- **THEN** the reviewer reports the mismatch as a confirmed finding and suggests a predicate name
- **AND** the completion hook rejects a successful outcome while the finding is unresolved, even when the declared checks pass

#### Scenario: Accept a term that describes the operation

- **WHEN** a changed method named `bypassCache()` actually bypasses the cache and follows applicable contracts
- **THEN** the reviewer accepts the name under the naming standard
- **AND** an equally clear personal alternative does not require a rename

#### Scenario: Complete after correction

- **WHEN** the author corrects a confirmed naming violation, passes the required checks and obtains a current passing independent review of the correction
- **THEN** the naming requirement is satisfied for successful completion
