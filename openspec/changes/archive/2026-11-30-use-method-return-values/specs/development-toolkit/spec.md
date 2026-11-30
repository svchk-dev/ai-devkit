## ADDED Requirements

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
