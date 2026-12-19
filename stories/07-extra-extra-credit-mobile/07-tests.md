# Mobile layout tests

You are working on the piece with the thicker border. Blue is UI, green is backend, amber is database, and purple is a third-party tool such as the browser or Bruno.

```mermaid
flowchart LR
  Test["UI tests"]:::ui
  Page["Store pages"]:::ui
  Test --> Page
  classDef ui fill:#bfdbfe,stroke:#1d4ed8,color:#1e3a8a
  classDef backend fill:#bbf7d0,stroke:#15803d,color:#14532d
  classDef database fill:#fde68a,stroke:#b45309,color:#78350f
  classDef third fill:#e9d5ff,stroke:#7e22ce,color:#581c87
  classDef current stroke-width:4px
  class Test current
```

Mobile layout is CSS. The existing page tests should still pass. Check the phone layout in the browser. Do not add a separate mobile test app.

## Tasks

- [ ] Run `npm test` and confirm the page tests still pass.
- [ ] Run `./gradlew test` and confirm the API tests still pass.
