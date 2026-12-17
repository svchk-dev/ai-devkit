# Spec Delta

## ADDED Requirements

### Requirement: Codex setup warns about repository-root plugin sources

When `add-to-codex` succeeds, its `next` guidance SHALL warn if the selected
AI Devkit plugin source is the marketplace root. The diagnostic MUST preserve
the user's selection, project opt-in behavior and explicit native trust review.
It MUST distinguish an unknown layout from a confirmed root source and MUST
NOT claim that the installed hooks are trusted or unchanged.

#### Scenario: Reuse an enabled plugin from a pinned root catalog

- **WHEN** setup reuses an enabled `ai-devkit@svchk-dev` whose source is the marketplace root, even with a newer Composer lock
- **THEN** the result reports `reused` and warns that this layout can cause repeated `Modified` prompts
- **AND** it directs the user to the replacement guide and identifies v0.10.2 as the first release with a separate plugin directory
- **AND** it leaves the shared plugin, marketplace pin and saved approvals untouched

#### Scenario: Install from a previously registered root catalog

- **WHEN** setup successfully installs the plugin from a registered Git or exported catalog that selects its root
- **THEN** the result reports `installed` with the same warning and guidance
- **AND** setup retains the registered catalog and enables the project profile as usual

#### Scenario: Select the dedicated plugin directory

- **WHEN** setup installs or reuses the plugin from the catalog's dedicated `plugins/ai-devkit` directory
- **THEN** the result retains the usual project trust, hook review and fresh-session guidance without a legacy warning
- **AND** differences between the project and client versions alone do not trigger a warning

#### Scenario: Layout information is inconclusive

- **WHEN** the required setup checks pass but optional source information is missing, ambiguous, unavailable or describes an unrecognized layout
- **THEN** setup succeeds and says it could not determine the layout, with a manual check for recurring prompts
- **AND** the guidance preserves explicit review and omits private paths and raw client errors

#### Scenario: A required setup operation fails

- **WHEN** setup cannot verify the project, install the plugin or confirm it is enabled
- **THEN** the command reports failure and does not newly opt in the project
- **AND** an unavailable layout diagnosis cannot turn that failure into success
