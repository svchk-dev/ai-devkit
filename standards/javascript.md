# JavaScript architecture

Apply this guidance when writing or materially changing JavaScript in a
consuming project. Follow the project's source layout, module system and
supported runtimes. Preserve framework contracts and documented local
exceptions within the current task scope.

## Organize by feature

Keep the components, behavior and integrations for a feature close to each
other. Use a focused component or module when a responsibility has its own
inputs, dependencies or reasons to change. A small feature can stay in one
cohesive module. Extract code shared across features when it has actual callers
in those features.

Let UI components handle rendering and interaction. Keep application behavior
and external I/O in their own modules when they have distinct responsibilities.
Keep entry points focused on wiring. Use ES module imports and exports where
the project supports them. Expose the operations callers need and keep internal
details inside the owning module. Pass dependencies explicitly through imports,
arguments, constructors or factories according to the project's conventions.

## Give state and resources an owner

Prefer an object or class for a cohesive responsibility that owns mutable state
across calls, manages a lifecycle or controls resources such as timers and
subscriptions. Keep its state and operations together. Give each instance its
own state when the instances act independently. When state is deliberately
shared, make its owner and consumers explicit.

Use the framework's component, store or hook when it already provides the
intended owner and lifecycle. Tie cleanup to that lifecycle so the owner releases
listeners, timers, subscriptions or pending work as appropriate.

Use a focused function for a simple standalone operation that can work with
explicit inputs and dependencies. Calculations, transformations and callbacks
often have this shape.

## Example: document editor

In a project that keeps its browser modules under `resources/js`, a document
feature could have this layout.

```text
resources/js/documents/
  draft-editor.js      UI events and editor state
  draft-autosave.js    Scheduling and timer ownership
  draft-api.js         Save queue and server communication
```

In `draft-editor.js`, import the scheduler with
`import { DraftAutosave } from './draft-autosave.js'`. Each editor creates
its own instance and passes the API module's function for queuing a draft
snapshot. Autosave owns its debounce timer. The save queue owns request
ordering and error handling.

```javascript
export class DraftAutosave {
    #enqueueDraftSave;
    #delayMs;
    #timeoutId;

    constructor(enqueueDraftSave, delayMs = 400) {
        this.#enqueueDraftSave = enqueueDraftSave;
        this.#delayMs = delayMs;
    }

    schedule(draftSnapshot) {
        this.cancelScheduledSave();
        this.#timeoutId = setTimeout(() => {
            this.#timeoutId = undefined;
            this.#enqueueDraftSave(draftSnapshot);
        }, this.#delayMs);
    }

    cancelScheduledSave() {
        clearTimeout(this.#timeoutId);
        this.#timeoutId = undefined;
    }
}
```

An explicit discard calls `cancelScheduledSave()` on the affected editor's
instance. Other editors keep their scheduled saves. On normal close, follow
the feature's save policy before cleaning up the timer.

Title normalization takes a string and returns a string. Keep it as a function
in its owning module.

```javascript
function normalizeDraftTitle(title) {
    return title.trim().replace(/\s+/gu, ' ');
}
```

## Review the changed code

- Check that each module belongs to the feature that owns it and each component
  has a clear responsibility.
- Follow imports and call sites to check that dependencies and public operations
  are visible and that callers use them as intended.
- Identify the owner of each mutable state and resource. Check that one instance
  can be used and cleaned up independently where the feature requires it.
- Check that the structure fits the current feature and the project's contracts.
