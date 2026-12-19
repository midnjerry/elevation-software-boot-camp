# Story: Maintenance metrics and alerts

Do this story last, after the store runs. It does not add a shopper or admin page. It adds the operations view used to watch availability, failed calls, and latency.

The Spring Boot API records metrics. Prometheus scrapes them. Grafana charts them and sends a notification when a TEA SLA target is missed.

This stack is free and runs on your machine. Do not add Datadog, New Relic, Dynatrace, or another hosted monitoring account.

Prometheus and Grafana can run with Docker Compose, or as native Windows installs if Docker Desktop cannot run on that machine. The run task has both paths.

The app emits metrics. It does not compute percentiles itself, and it does not email on every failed request.

The targets below come from TEA Attachment K, the Service Level Agreement. This boot camp uses those same numbers for local notifications. It does not invoice service credits.

```text
Spring Boot API
  -> /actuator/prometheus
    -> Prometheus
      -> Grafana dashboard
        -> Grafana alert
```

## TEA SLA targets used here

| Metric | TEA target | How this story measures it |
| --- | --- | --- |
| Application uptime | 99.9% per calendar month | Prometheus target up or down. Downtime starts when monitoring sees the API unavailable. |
| API response time | Under 2 seconds at the 95th percentile | `http.server.requests` histogram, then `histogram_quantile(0.95, ...)`. |
| Page load, desktop key pages | Under 4 seconds at the 95th percentile | Browser check of `/products`, product detail, `/cart`, and `/checkout`. |
| Page load, mobile key pages | Under 3 seconds at the 95th percentile | Same pages at about 375px wide, if the mobile story is done. |

TEA defines the 95th percentile as the point where 95% of measured calls are that fast or faster. Keep p50 and p90 on the dashboard as well. p50 is the typical call. p90 is the slow tail. The notification threshold for API speed is the TEA p95 target.

## Severity used by the notifications

| Severity | When it fires in this store | Acknowledge | Resolve |
| --- | --- | --- | --- |
| 1 Critical | The API is down, or catalog or checkout is unusable. | 1 hour | 24 hours |
| 2 Urgent | API p95 is 2 seconds or slower, or a core route is failing while the process is still up. | 4 business hours | 2 business days |
| 3 Standard | A non-critical route is failing, and a workaround exists. | 24 business hours | 5 business days |
| 4 Informational | A `404` or another expected `4xx`. Show it on the dashboard. | No page | No page |

A missing product is a `404`. That is an expected REST result, not a Severity 1 outage.

## Tasks

1. [Add Actuator and Prometheus](01-add-actuator.md)
2. [Expose metrics and histograms](02-expose-metrics.md)
3. [Run Prometheus and Grafana](03-run-prometheus-and-grafana.md)
4. [Build the dashboard](04-dashboard.md)
5. [Add alert rules](05-alerts.md)
6. [Check metrics and alerts](06-check-metrics-and-alerts.md)
7. [Write the SLA report](07-sla-report.md)
8. [Maintenance tests](08-tests.md)

## Done when

- `GET /actuator/health` reports that the API is up.
- `GET /actuator/prometheus` includes `http_server_requests_seconds` counts and histogram buckets.
- Prometheus is scraping the local API.
- Grafana shows uptime, request rate, `5xx` ratio, `4xx` count, p50, p90, and API p95.
- Grafana notifications use TEA Severity 1 and Severity 2, with the uptime and API p95 targets.
- A `404` shows up as a `4xx`. It does not by itself fire a Severity 1 alert.
- The Angular UI does not call the Actuator endpoints.
- A short SLA report records uptime, API p95, and whether the TEA targets were met.
