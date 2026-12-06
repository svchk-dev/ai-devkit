# Design

## Context

`standards/coding.md` defines shared responsibility rules and gives examples
for PHP. `standards/architecture.md` describes the toolkit's default consumer
areas. JavaScript needs examples that fit the consumer's own source roots,
module system and framework entry points.

Boost directs consumers to `standards/index.md`. The agent context already
references the index and the general coding standard for applicable code work.
The existing legacy sync copies standards from the same directory used by
single-file consumers through the installed Composer package.

## Goals / Non-Goals

Give authors and reviewers a shared way to identify component boundaries and
state ownership in the code being changed. Keep the scope to guidance delivered
through existing package, context and review entry points. Apply it within the
consumer's current technology and layout.

## Decisions

### Make the guidance discoverable from both entry points

Put the JavaScript guidance in `standards/javascript.md`. Add a JavaScript row
in `standards/index.md` and a short direction in `standards/coding.md` to read
the new page for JavaScript work. A separate page gives the feature and
lifecycle examples a clear home. The general standard can keep its existing
role as the common entry point.

### Group code by feature and split it when responsibilities differ

Use one neutral document editor example. Keep the editor component, draft
autosave and transport code together under the document feature. The editor
handles UI interaction, autosave owns scheduling and the transport handles
communication with the server. Keep bootstrap code focused on wiring and expose
the operations other modules actually call. A small feature can start in one
cohesive module. Shared code needs real callers across feature boundaries.
Show ES module imports and exports where supported by the consumer. Use the
project's existing module conventions at integration boundaries.

The feature grouping and module boundary examples draw on the
[Angular style guide](https://angular.dev/style-guide#organize-your-project-by-feature-areas)
and [MDN's JavaScript modules guide](https://developer.mozilla.org/en-US/docs/Web/JavaScript/Guide/Modules).

### Choose the form that gives state an owner

Use a per-editor `DraftAutosave` instance to show how state, operations and
cleanup stay together. Pass the save dependency explicitly. Show how an explicit
discard cancels scheduled work for one draft while another editor can continue.
Normal close follows the feature's save policy. Use a simple helper such as
`normalizeDraftTitle()` to show the function case. A class, a factory returning
an object, or the framework's existing component or state primitive can serve
as the owner. Follow the consumer's established framework mechanism and
declared runtime support.

Use [MDN's class guide](https://developer.mozilla.org/en-US/docs/Web/JavaScript/Guide/Using_classes)
for the plain JavaScript form, [Alpine.data](https://alpinejs.dev/globals/alpine-data)
for an object with lifecycle methods, and [Thinking in React](https://react.dev/learn/thinking-in-react)
for state ownership in a function component.

### Review the behavior across the boundaries

Use the existing independent review flow. Give reviewers concrete questions in
the standard about the responsibility of each component, which module owns
mutable state, how resources are cleaned up, and what imports cross the feature
boundary. These checks depend on reading the call sites and lifecycle. A lint
rule keyed to the presence of classes or bare functions cannot establish them.

## Risks / Trade-offs

- A prescribed folder tree can create empty layers. Use the example to explain
  responsibilities and split code where it serves a current need.
- A class with no owned state or lifecycle can obscure a small operation.
  Show the focused function alongside the stateful owner.
- Consumers may treat the existing standard index as their only entry point.
  Verify the new page is shipped and reachable from both the index and coding
  guidance in the supported layouts.
