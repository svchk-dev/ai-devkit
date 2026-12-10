## ADDED Requirements

### Requirement: Stable approval of unchanged shared Codex hooks

The toolkit SHALL distribute the shared Codex plugin independently of checkout
metadata. With the same client, plugin identity, policy and saved approvals,
equivalent installations MUST preserve approval of unchanged plugin contents.
Codex MUST retain control of initial review and review after hook changes.

#### Scenario: Install from either supported catalog

- **WHEN** a user installs `ai-devkit@svchk-dev` from a Git release or its exported local catalog
- **THEN** both supply the same plugin files without Git metadata or dependencies on the surrounding checkout
- **AND** all seven hooks and both shared skills resolve from the installed plugin
- **AND** hook dispatch still requires project opt-in, trust and a verified toolkit selection

#### Scenario: Share the synchronized adapter across installation methods

- **WHEN** two projects install the same locked release from Git source and a distribution archive
- **THEN** the same synchronized adapter passes the toolkit identity check in both installations

#### Scenario: Start new sessions after checkout activity

- **WHEN** the user has approved all seven hooks and only checkout metadata or unrelated files outside the plugin change
- **THEN** subsequent sessions retain approval for all seven hooks without another prompt
- **AND** reinstalling the same plugin contents with saved approvals intact preserves that result

#### Scenario: Review changed commands

- **WHEN** a previously approved hook command changes
- **THEN** Codex requires review before running the changed hook
- **AND** the toolkit neither edits saved approvals nor disables native review

#### Scenario: Upgrade an existing root installation

- **WHEN** a user follows the documented migration from a pinned or reused root installation
- **THEN** the instructions cover selecting the corrected catalog, replacing the shared plugin and checking its hooks in a fresh session
- **AND** any new approval remains an explicit user decision
