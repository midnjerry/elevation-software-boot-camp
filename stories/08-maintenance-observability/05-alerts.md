# Add alert rules

You are working on the highlighted piece.

```mermaid
flowchart LR
  Api["Spring Boot API"]:::rest
  Metrics["/actuator/prometheus"]:::rest
  Prom["Prometheus"]:::rest
  Graf["Grafana"]:::rest
  Alert["Grafana alert"]:::here
  Api --> Metrics --> Prom --> Graf --> Alert
  classDef here fill:#f6c445,stroke:#8a5a00,stroke-width:3px,color:#1a1a1a
  classDef rest fill:#e7eef6,stroke:#64748b,color:#1a1a1a
```

An alert is a notification that a TEA SLA symptom is happening. TEA starts downtime when monitoring detects the outage. Match the notification to the Attachment K severity and target. Do not alert on every single failed request, and do not alert on every `404`.

Grafana Alerting is free. A rule watches a Prometheus query. When the query meets the TEA miss, Grafana fires the alert.

## Notification text

Write the Grafana message so a person can act on it. Include severity, metric, TEA target, and current value.

Severity 1 example:

```text
Severity 1 Critical
The store API is unavailable.
TEA uptime target: 99.9% per calendar month.
Acknowledge within 1 hour. Resolve within 24 hours.
```

Severity 2 example:

```text
Severity 2 Urgent
API p95 is at or above 2 seconds.
TEA API response target: under 2 seconds at the 95th percentile.
Acknowledge within 4 business hours. Resolve within 2 business days.
```

## Tasks

- [ ] Add a Severity 1 alert that fires when the Spring Boot Prometheus target is down for 2 minutes. Use the Severity 1 message above.
- [ ] Add a Severity 2 alert that fires when API p95 stays at or above 2 seconds for 5 minutes. Use the Severity 2 message above.
- [ ] Add a Severity 2 alert that fires when catalog or checkout `5xx` responses continue for 5 minutes while the API process is still up.
- [ ] Do not add an alert that fires on every `400` or `404`. Those stay on the `4xx` panel as Severity 4 information.
- [ ] Show firing alerts in Grafana, with the severity in the title.

A 30-day month at 99.9% uptime allows about 43 minutes of downtime. The Severity 1 alert is what starts that clock. Do not wait until the monthly percent has already missed.

Optional: send the alert email to Mailpit on your machine. Mailpit is a free local inbox at `http://localhost:8025`. Grafana can use it as the SMTP server. The email should carry the same severity, target, and acknowledge time as the Grafana message.

The notification is for maintenance. Order confirmation email is a different feature, and this story does not require it.
