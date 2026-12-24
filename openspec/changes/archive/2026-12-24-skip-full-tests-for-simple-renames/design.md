# Design

## Context

The [testing standard](../../../../standards/testing.md) currently calls for the
complete project checks at completion. The [workflow](../../../../standards/workflow.md)
requires current evidence and independent review. The adapter already supports
named lists of checks, and both review preparation and completion consult the
selected list. The usual PHP and runtime profiles include `full`.

## Goals / Non-Goals

Make the common case quick while keeping a clear record of what was checked.
Leave behavior changes, continuous integration, publication and consumer
configuration outside this exception.

## Decisions

### Classify the actual edits

Compare the task with its starting state. Follow the old and new names through
declarations, matching filenames, imports, inheritance, call sites and relevant
string registrations. Check that callers still reach the same implementation.
Ignore unrelated earlier edits when classifying the task. A file count or Git
rename score cannot establish that a method kept its behavior.

Use the [testing rule](specs/development-toolkit/spec.md) for test selection.
If a critical callback needs a runtime check, select the existing test for
that operation. Report a missing or failing test and the remaining risk.
Do not expand a filter to the whole suite when it matches nothing. If behavior
cannot be established, return to the ordinary verification policy.

### Use the existing adapter and review flow

Explain the exception in the testing standard and link to it from workflow
and reviewer guidance. Show a consumer-owned `rename` profile in the
[adapter guide](../../../../docs/adapter.md). For a project with both commands
declared, `"rename": ["conventions", "format"]` is a valid entry alongside
its existing profiles. It keeps the PHP checks used by the completion hook.
Projects can use an equivalent existing profile. Keep any focused test
results visible to the reviewer, including the exact test selection.

Select the applicable profile at task registration. Reassess the final diff
during independent review. If scope grows, use the existing scope command to
select the ordinary profile and refresh required evidence. A global change
to the PHP profile would weaken unrelated tasks. An automatic detector would
miss framework conventions and supported names outside the repository.

## Risks / Trade-offs

- A stored class name or externally invoked method can carry meaning beyond
  its implementation. Treat a changed contract as ordinary code work.
- A consumer may require a full run for all code. Document adoption alongside
  its local rules. Keep incompatible obligations visible when the user rules
  out that run, as described in the [workflow contract](specs/agent-development-workflow/spec.md).

## Migration Plan

Distribute the guidance with the toolkit. Consumers with explicit profiles
can add the documented entry and align their local verification rules during
an authorized update. Removing that entry and returning to the ordinary
profile restores previous check selection. No application data changes.
