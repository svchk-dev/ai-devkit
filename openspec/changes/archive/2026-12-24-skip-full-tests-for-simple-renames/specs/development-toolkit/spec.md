# Spec Delta

## ADDED Requirements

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
