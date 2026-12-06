# Design

## Context

Codex reads the skill directories declared in the plugin manifest. Laravel
Boost discovers directories in the Composer package and uses the `name` in
each `SKILL.md` as the installed skill name.

## Decisions

Use the `devkit-` prefix for both the directories and skill names so the
directory matches the metadata. Update the Codex manifest to point to the new
locations. The update and publication skills refer to each other by the new
names and retain the existing dependency-update handoff.

Set explicit AI Devkit display names for both skills. This keeps the familiar
picker labels when Codex loads the prefixed invocation names.

## Migration Plan

Use a manual Composer update for the first upgrade in Boost projects. A Boost
refresh triggered during Composer's update can remove the earlier publication
skill while the earlier update workflow still needs it.

Refresh the Codex catalog or rerun the existing Boost update workflow after
installing the new release. Update saved invocations to use the prefixed names.
Projects pinned to an earlier release continue to use that release's names.
