# Spec Delta

## ADDED Requirements

### Requirement: Independent source checkout verification

The toolkit's locked development install SHALL support its own diagnostics,
formatting, analysis and tests without requiring tools used only by independent
consumers. Consumer verification MUST continue to exercise selected integrations
with the dependencies installed in each consumer.

#### Scenario: Check the toolkit from source

- **WHEN** a contributor installs the checkout's locked dependencies
- **THEN** the root install omits Deptrac, Larastan, Boost and Testbench
- **AND** `doctor` accepts the checkout with its `src` root and custom architecture
- **AND** the existing checks can run against real Laravel framework contracts

#### Scenario: Verify integrations in independent consumers

- **WHEN** the checkout runs consumer acceptance without those root tools
- **THEN** the application exercises Boost discovery and Deptrac area checks
- **AND** a package selecting `laravel-package` still needs its own Testbench host
- **AND** a missing host produces an actionable diagnostic
