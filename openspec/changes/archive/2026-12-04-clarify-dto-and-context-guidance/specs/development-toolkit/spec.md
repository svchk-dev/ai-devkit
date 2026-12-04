# Spec Delta

## ADDED Requirements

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
