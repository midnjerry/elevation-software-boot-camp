# Postgres tests

You are working on the highlighted piece.

```mermaid
flowchart LR
  Test["Existing tests"]:::here
  Api["Spring Boot tests"]:::rest
  Ui["Angular tests"]:::rest
  Test --> Api
  Test --> Ui
  classDef here fill:#f6c445,stroke:#8a5a00,stroke-width:3px,color:#1a1a1a
  classDef rest fill:#e7eef6,stroke:#64748b,color:#1a1a1a
```

The automated tests can keep using H2. They should not need a running Postgres server. After you point the app at Postgres, run the same suites and confirm the switch did not break them.

## Tasks

- [ ] Run `./gradlew test`.
- [ ] Run `npm test`.
- [ ] Confirm both suites still pass after the Postgres change.
