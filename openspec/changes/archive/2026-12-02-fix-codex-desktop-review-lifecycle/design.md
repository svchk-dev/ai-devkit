# Design

## Context

The native CLI supplies the selected reviewer role. A Desktop collaboration
event can expose an exact task name and returned child while its assignment
metadata is opaque. The current workflow can therefore lose the association
before the hook receives reviewer completion.

## Decisions

- Use the Desktop launch event, exact current request task name and matching
  returned child path together. An explicit role still follows the existing role
  policy. Preserve the observed completion, scope, snapshot, rule identity and
  check receipt requirements.
- Record an input identity with explicit non-success handoffs. Compare the
  repository generation, scope, check receipts and review request and result on
  later turns. An unchanged later turn can end with the handoff still pending.
  Edits, evidence changes and attempts to complete require the normal gates.

## Verification

Exercise matching and mismatched launches, observed completion and unchanged
versus edited follow-up turns through the workflow dispatcher.
