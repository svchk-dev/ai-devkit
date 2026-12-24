# Spec Delta

## ADDED Requirements

### Requirement: Verification scope for simple renames

The workflow SHALL guide agents to use a code verification profile without
the full suite for a simple class or method rename when project policy allows.
Independent review SHALL confirm eligibility against the actual task changes
and applicable contracts. The workflow MUST preserve explicit consumer checks,
evidence freshness and release requirements.

#### Scenario: Complete a rename with a declared lightweight profile

- **WHEN** the consumer offers a code profile without the full suite and review confirms a mechanical rename
- **THEN** current results for that profile and a passing independent review satisfy the task without a full test receipt
- **AND** the agent reports any focused test results separately and never credits an unexecuted suite

#### Scenario: Assess a rename in a working tree with earlier edits

- **WHEN** unrelated behavior changes predate the task and the rename can be isolated even in a shared file
- **THEN** the agent and reviewer classify only the changes owned by the task
- **AND** they preserve the earlier edits and their verification obligations

#### Scenario: Reassess a broader change

- **WHEN** the task grows to include logic changes or review cannot establish that supported behavior is preserved
- **THEN** the agent applies the ordinary code verification requirements before claiming completion
- **AND** evidence for the narrower scope cannot satisfy missing checks

#### Scenario: Existing policy requires the full suite

- **WHEN** every applicable code profile requires the full suite and the user has excluded that run
- **THEN** the agent reports the outstanding obligation and the checks actually performed without starting the suite
- **AND** the agent leaves project settings intact and never substitutes a documentation profile for code verification

#### Scenario: Publish after a rename

- **WHEN** a separately authorized release requires a full run
- **THEN** completing a simple rename grants no exemption from that release check
