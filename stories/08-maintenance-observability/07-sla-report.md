# Write the SLA report

You are working on the piece with the thicker border. Blue is UI, green is backend, amber is database, and purple is a third-party tool such as the browser or Bruno.

```mermaid
flowchart LR
  Api["Controllers"]:::backend
  Metrics["/actuator/prometheus"]:::backend
  Prom["Prometheus"]:::third
  Graf["Grafana"]:::third
  Report["SLA report"]:::third
  Api --> Metrics --> Prom --> Graf --> Report
  classDef ui fill:#bfdbfe,stroke:#1d4ed8,color:#1e3a8a
  classDef backend fill:#bbf7d0,stroke:#15803d,color:#14532d
  classDef database fill:#fde68a,stroke:#b45309,color:#78350f
  classDef third fill:#e9d5ff,stroke:#7e22ce,color:#581c87
  classDef current stroke-width:4px
  class Report current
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
