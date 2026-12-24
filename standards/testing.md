# Testing defaults

Write tests for business logic, service behavior, important rejection paths,
atomicity and regressions at supported production boundaries. Test observable
contracts, not private structure, trivial delegation or a coverage percentage.
Do not add production APIs solely for tests. Do not add dedicated migration tests
or repeat framework persistence/cast/schema declarations; exercise storage
restrictions through the business operations they protect. Mandatory integration
and consumer verification still apply.

Use the project's installed PHPUnit/Pest and Laravel helpers, nearby conventions
and framework fakes that preserve actual behavior. Keep fixtures and test support
inside tests. Separate preparation, operation and assertions with blank lines;
independent scenarios get independent visual blocks. Assertions should identify a
concrete observable result and high-value rejected-state effects.

For versioned integrations and same-origin frontend operations, run the
[HTTP review scenarios](laravel.md#http-review-scenarios) in the application
or package host. Exercise the HTTP boundary with the relevant middleware
enabled. Check that the test environment actually enforces CSRF protection
when testing rejection.

Use real isolated storage for integration behavior. Resolve and validate actual
database, role, server, schema, filesystem and queue targets before mutation or
cleanup. Never substitute a different database engine silently. Cleanup owns
only that run's resources and explicit preservation sentinels, not a global
inventory. Stop workers before deleting their isolated fixtures. Preserve
unrelated runs, development data and credentials.

Control nondeterministic time, randomness, network and process dependencies at
their proper boundaries. Preserve real required consistency subscribers when
checking business reactions. Test commit/rollback timing and observable effects,
not only dispatch assertions. No fake should hide a required reaction.

Use focused checks while iterating and the complete required project gates once
inputs settle. For simple renames, select checks as described below. Reuse current
successful receipts only when their relevant inputs are unchanged. Structural
docs/spec checks do not prove runtime or browser output.
Report actual commands, failures, unavailable checks and evidence limitations.

## Simple class and method renames

When project policy allows, skip the full suite and run no tests by default
if the task changes only class or method names and their references. Compare
the diff with the working tree at task start. Isolate earlier edits even in
the same file and preserve both those edits and their verification obligations.

- For a class, check the matching file and autoload location, imports, type
  hints, inheritance and registrations.
- For a method, check its declaration, overrides, direct callers and callbacks
  registered by name. Verify that inputs, outputs, visibility and side effects
  stay the same.

Search for both old and new names, including string references. Confirm that
callers still reach the same implementation and that supported contracts,
including stored names and names used by external callers, remain intact.

Only a concrete critical risk warrants a focused test. For example, if the
references cannot show whether the framework invokes a renamed authorization
callback, run only the tests for that authorization path. Report the risk,
exact selection, actual results and any remaining uncertainty. Report a missing
or failing test. Never widen an empty filter to the whole suite.

Use ordinary code verification if the task changes logic (such as a condition
or return value), breaks a supported contract or leaves behavior uncertain.
Explicit project checks, CI and release requirements still apply.
