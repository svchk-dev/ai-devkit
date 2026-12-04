# Design

## Context

The standards index directs consumers to [the shared coding standard](../../../../standards/coding.md).
Its `Classes and typed objects` section already defines ownership, role-based
naming, DTO construction and boundary adaptation. Put the selection guidance in
that section so authors see it before deciding what type to introduce.

## Goals / Non-Goals

Apply the recommendation to the PHP being written or materially changed. Use
the result's consumer and the operation's signature to judge whether an object
makes the contract clearer. Preserve the existing types at supported framework
and public boundaries.

## Decisions

- Introduce two short cues in the existing section. An associative array with
  several predefined keys, especially mixed types or optional fields read by a
  caller, can represent a single record. A long signature or repeated group of
  forwarded arguments can carry one operation's context. Use cohesion and
  ownership to make the decision. A field or parameter count alone says little
  about either.
- Use a report preview as the result example. Show an associative array of
  report details, source, optional generation time and attachments, then a
  function returning `ReportPreview` through `ReportPreviewFactory::make()`.
  Show the result's named typed properties, including a nullable timestamp, and
  keep the attachments as a collection. Retain the existing naming guidance
  for inputs, results, snapshots and view models.
- Use report rendering as the context example. Group locale, time zone and
  output format in a feature-local `ReportRenderContext` and pass it explicitly
  to `render(Report $report, ReportRenderContext $reportRenderContext)`. Keep
  the report as an explicit input and collaborators as declared dependencies.
  Laravel's `Context` facade serves ambient execution metadata. The typed
  parameter declares which settings the operation needs.
- Use the existing coding-standard review to assess the recommendation against
  the producer and callers. A reviewer can verify how the values are used and
  which contracts constrain the change.

## Risks / Trade-offs

- One-off wrappers add ceremony and obscure natural types. Show arrays for
  natural lists and maps, and show boundary conversion where an external
  contract requires a payload array.
- An oversized context hides important inputs and dependencies. Group only
  settings with the same scope and keep distinct inputs visible in the signature.
