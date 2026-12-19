# Maintenance tests

You are working on the highlighted piece.

```mermaid
flowchart LR
  Test["Existing suites"]:::here
  Api["Spring Boot tests"]:::rest
  Ui["Angular tests"]:::rest
  Test --> Api
  Test --> Ui
  classDef here fill:#f6c445,stroke:#8a5a00,stroke-width:3px,color:#1a1a1a
  classDef rest fill:#e7eef6,stroke:#64748b,color:#1a1a1a
```

Adding Actuator should not break the store tests. Grafana checks stay manual.

## Tasks

- [ ] Run `./gradlew test`.
- [ ] Run `npm test`.
- [ ] Confirm both suites still pass after the metrics change.
