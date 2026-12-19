# What not to automate

You are working on the highlighted piece.

```mermaid
flowchart LR
  Unit["Unit tests"]:::rest
  Integ["Integration tests"]:::rest
  E2e["Browser and Bruno"]:::here
  Unit --> Integ --> E2e
  classDef here fill:#f6c445,stroke:#8a5a00,stroke-width:3px,color:#1a1a1a
  classDef rest fill:#e7eef6,stroke:#64748b,color:#1a1a1a
```

The top of the triangle stays small. Do not write a browser script for every story.

## Tasks

- [ ] Use Bruno for a manual API check when a story names a URL and a status code.
- [ ] Use the browser once for the shopper path and once for the admin path.
- [ ] If you do the mobile story, check a phone width and a desktop width by hand.
- [ ] Do not add Cypress, Playwright, or another end-to-end runner unless you are asked to.

When a rule can be checked with a unit test, add the unit test. Use the browser to see that the page still fits together.
