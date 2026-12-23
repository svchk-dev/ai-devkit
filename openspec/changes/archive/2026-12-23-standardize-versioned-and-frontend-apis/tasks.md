# Tasks

## 1. Document the two delivery boundaries

- [x] 1.1 Update `standards/architecture.md` and `standards/index.md` with the client decision, versioned feature tree and Web role subdirectories. Align the consumer layout in `README.md` by showing `Api/V1/Orders/` and the Web REST placement. Trace a neutral application and package example from each route to its PSR-4 class, checking Main isolation, configured roots and the existing override policy.
- [x] 1.2 Add the three route files, stable names, single prefix registration and compatibility guidance to `standards/laravel.md`. Review the examples against a host with an automatic API prefix, a subpath and a conflicting name or implicit HEAD route.
- [x] 1.3 Exercise discovery of both guidance sections in the resource tests. Run `node --test tests/Node/resources.test.mjs` and verify explicit architecture overrides remain intact without generating consumer classes or routes.

## 2. Specify operation contracts and access

- [x] 2.1 Show typed invokable actions, matching Form Requests and responses for a bodyless versioned read and a feature-local frontend collection. Verify that every example in the linked standards resolves to the intended feature, role, namespace and version and keeps the document action separate.
- [x] 2.2 Document shared authentication, pre-authentication and client throttling, trusted capabilities and authoritative domain checks. Review a protected operation against missing, forged and revoked credentials, session-only access, rate limits and dependency failure. Check that the example leaks no secrets.
- [x] 2.3 Document resource URLs, method semantics, idempotence, explicit inputs, safe representations, errors and headers. Include same-origin reads, session-protected writes and declared fallback behavior. Verify examples for 405 with `Allow`, JSON validation failure, an empty 204 and a native 303.
- [x] 2.4 Link the HTTP review scenarios from the testing guidance. Walk through cached and uncached routes, middleware order, absence of unintended operations, compatibility across majors and simultaneous frontend adoption. Confirm each scenario in the capability delta has a review or test case.

## 3. Verify the delivered guidance

- [x] 3.1 Update pending release notes and verify the installed standards from a disposable consumer. Check that installation and refresh preserve consumer code and documented exceptions.
- [x] 3.2 Run strict OpenSpec validation and `make check`. Review all changed artifacts for neutral examples and obtain independent review of the final scope and evidence.
