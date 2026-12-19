# Mobile layout tests

You are working on the highlighted piece.

```mermaid
flowchart LR
  Test["UI tests"]:::here
  Page["Store pages"]:::rest
  Test --> Page
  classDef here fill:#f6c445,stroke:#8a5a00,stroke-width:3px,color:#1a1a1a
  classDef rest fill:#e7eef6,stroke:#64748b,color:#1a1a1a
```

Mobile layout is CSS. The existing page tests should still pass. Check the phone layout in the browser. Do not add a separate mobile test app.

## Tasks

- [ ] Run `npm test` and confirm the page tests still pass.
- [ ] Run `./gradlew test` and confirm the API tests still pass.
