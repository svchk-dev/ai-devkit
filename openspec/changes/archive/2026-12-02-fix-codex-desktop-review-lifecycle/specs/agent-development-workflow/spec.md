## MODIFIED Requirements

### Requirement: Completed separate independent review

Successful repository-changing completion SHALL require an observed completed
separate reviewer assessment of current authorized changes and required evidence.
Unresolved confirmed findings or unavailable required scope MUST prevent a passed
verdict. Read-only tasks and reviewers MUST NOT require recursive review.

#### Scenario: Complete a current review

- **WHEN** a separately invoked reviewer finishes with verified matching scope and no unresolved findings
- **THEN** its observed identity and assessment can satisfy the review obligation
- **AND** coordinator-authored text cannot substitute for that assessment

#### Scenario: Change reviewed inputs

- **WHEN** substantive changes affect reviewed inputs after the reviewer finishes
- **THEN** the prior review is stale and follow-up review is required

#### Scenario: Correlate a Desktop reviewer with opaque assignment metadata

- **WHEN** a Desktop collaboration launch without an explicit agent role reports the exact name from a prepared request and returns its matching separate child
- **THEN** Devkit may observe that child as the reviewer for the request
- **AND** Devkit requires that child's completion and matching structured evidence before crediting review

### Requirement: Honest and bounded task completion

The workflow SHALL distinguish success, progress, waiting and incomplete work
using current task-bound checkpoints. Missing evidence MUST produce actionable
feedback without an endless retry loop. Interruption MUST preserve pending
obligations and MUST NOT authorize new scope or publication.

#### Scenario: Finish with missing evidence

- **WHEN** successful completion is requested without a current required check or review
- **THEN** success is rejected with the missing action
- **AND** progress or a concrete incomplete handoff remains possible

#### Scenario: Interrupt or start another task

- **WHEN** the user interrupts work or the session starts another task
- **THEN** pending state remains isolated to its original task
- **AND** a consumed checkpoint cannot authorize the later work

#### Scenario: Inspect unchanged work after a non-success handoff

- **WHEN** a later turn leaves the repository, task scope and verification evidence unchanged after an explicit progress, waiting or incomplete checkpoint
- **THEN** the turn may end without repeating the prior missing-evidence prompt
- **AND** the task remains pending and successful completion still requires a current checkpoint and evidence
