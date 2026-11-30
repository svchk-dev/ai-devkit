# Development Toolkit Spec Delta

## ADDED Requirements

### Requirement: Clear identifier names

The shared coding standard SHALL require new and renamed method, class and
variable identifiers to use familiar, accurate terms that convey meaning at the
point of use. It SHALL prefer established project, language and framework terms
when they describe the same concept and preserve external naming contracts and
documented local exceptions.

#### Scenario: Name a query and a state change

- **WHEN** one method reads whether the cache is unavailable and another attempts to record that state and reports whether the attempt succeeded
- **THEN** the standard directs the author to a predicate such as `isCacheUnavailable()` and an action such as `tryMarkCacheUnavailable()`

#### Scenario: Name a class and a variable for their roles

- **WHEN** a new class renders invoices as PDFs and a variable holds the invoice total in cents
- **THEN** the standard directs the author to names that identify the responsibility and value, such as `InvoicePdfRenderer` and `$invoiceTotalInCents`

#### Scenario: Follow an established naming contract

- **WHEN** a name follows an external callback or API contract, or a documented local exception applies
- **THEN** the standard directs the author to follow that contract or exception
