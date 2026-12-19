# Write the SLA report

You are working on the highlighted piece.

```mermaid
flowchart LR
  Api["Spring Boot API"]:::rest
  Metrics["/actuator/prometheus"]:::rest
  Prom["Prometheus"]:::rest
  Graf["Grafana"]:::rest
  Report["SLA report"]:::here
  Api --> Metrics --> Prom --> Graf --> Report
  classDef here fill:#f6c445,stroke:#8a5a00,stroke-width:3px,color:#1a1a1a
  classDef rest fill:#e7eef6,stroke:#64748b,color:#1a1a1a
```

TEA requires a monthly SLA report by the fifth business day of the next month. For this boot camp, write one short report for the time you have been measuring.

## Tasks

- [ ] Record the measurement window.
- [ ] Record uptime percent and whether it met 99.9%.
- [ ] Record API p95 and whether it stayed under 2 seconds.
- [ ] Record desktop page load for the key pages and whether it stayed under 4 seconds.
- [ ] If the mobile story is done, record mobile page load and whether it stayed under 3 seconds.
- [ ] List any Severity 1 or Severity 2 alerts that fired.
- [ ] If a target was missed, write one sentence on the cause and the fix.

Keep the report in the story folder or in your notes. This exercise does not calculate TEA service credits.
