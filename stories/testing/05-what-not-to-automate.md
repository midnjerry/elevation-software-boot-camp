# What not to automate

You are working on the piece with the thicker border. Blue is UI, green is backend, amber is database, and purple is a third-party tool such as the browser or Bruno.

```mermaid
flowchart LR
  Unit["Unit tests"]:::backend
  Integ["Integration tests"]:::backend
  E2e["Browser and Bruno"]:::third
  Unit --> Integ --> E2e
  classDef ui fill:#bfdbfe,stroke:#1d4ed8,color:#1e3a8a
  classDef backend fill:#bbf7d0,stroke:#15803d,color:#14532d
  classDef database fill:#fde68a,stroke:#b45309,color:#78350f
  classDef third fill:#e9d5ff,stroke:#7e22ce,color:#581c87
  classDef current stroke-width:4px
  class E2e current
```

The top of the triangle stays small. Do not write a browser script for every story.

## Tasks

- [ ] Use Bruno for a manual API check when a story names a URL and a status code.
- [ ] Use the browser once for the shopper path and once for the admin path.
- [ ] If you do the mobile story, check a phone width and a desktop width by hand.
- [ ] Do not add Cypress, Playwright, or another end-to-end runner unless you are asked to.

When a rule can be checked with a unit test, add the unit test. Use the browser to see that the page still fits together.
