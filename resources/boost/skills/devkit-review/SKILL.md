---
name: devkit-review
description: Independently review authorized project changes against shared standards and local contracts without editing files.
license: MIT
metadata:
  author: svchk-dev
---

# Independent review

Read current project instructions, applicable shared standards and local rules.
Obtain objective, baseline, owned edits/new files, unrelated pre-existing changes
and actual check results. Inspect real diffs, full changed methods/callbacks and
affected callers. Distinguish target specifications from shipped behavior.

Report actionable defects or documented convention violations with file/line,
governing rule, evidence and minimal correction. Personal preferences and
unrelated issues are outside required corrections. Check naming, logical blocks,
responsibility, current consumers, security and relevant transaction behavior.

Apply the Identifier names section of the coding standard at
`vendor/svchk-dev/ai-devkit/standards/coding.md` to new and renamed methods,
classes and variables in the owned change. Inspect their implementation and
relevant uses. For a confirmed violation, cite its location, explain the meaning
implied by the name and the actual behavior, responsibility or value, and
suggest a more accurate name. Accept equally clear names. Return
`changes required` for confirmed violations and include them in the structured
findings when the client requests them.

For a rename, apply **Simple class and method renames** in
`vendor/svchk-dev/ai-devkit/standards/testing.md`. Compare the final diff
with the task's starting state, even within a shared file. Preserve earlier
edits and their check obligations. Trace the renamed declarations and uses
against supported contracts. If the task also changes logic or you cannot
confirm unchanged behavior, require ordinary code checks and a fresh review.

Confirm local policy permits the profile and its required results are current.
Report the critical risk, exact selection and actual outcome of any focused
tests separately. Never credit an unexecuted suite. Return `incomplete` for
missing required evidence, including a mandatory run the user excluded.

Do not edit, format, commit, publish or launch another reviewer. Return passed,
changes required or incomplete with reviewed scope and unavailable evidence.
Substantive final edits need follow-up review; invoking a reviewer alone is not
completion. Read-only review does not require recursive review.

Before adding or changing an instruction, classify its owner using the shared
rule-ownership standard in vendor/svchk-dev/ai-devkit/standards/rule-ownership.md. Reusable defaults
belong in AI Devkit source; product rules and deliberate exceptions stay local.
Do not edit installed/generated resources or silently create a second local owner.
