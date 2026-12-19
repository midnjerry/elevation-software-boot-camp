# Expose metrics and histograms

You are working on the highlighted piece.

```mermaid
flowchart LR
  Api["Spring Boot API"]:::rest
  Metrics["/actuator/prometheus"]:::here
  Prom["Prometheus"]:::rest
  Graf["Grafana"]:::rest
  Alert["Alert"]:::rest
  Api --> Metrics --> Prom --> Graf --> Alert
  classDef here fill:#f6c445,stroke:#8a5a00,stroke-width:3px,color:#1a1a1a
  classDef rest fill:#e7eef6,stroke:#64748b,color:#1a1a1a
```

Actuator endpoints are closed until you expose them. Prometheus needs `/actuator/prometheus`. You also need histogram buckets so Grafana can compute p50, p90, and the TEA p95.

Use histogram buckets, not percentiles computed inside the JVM. Prometheus adds histogram buckets over time and then estimates the percentile with `histogram_quantile`. A percentile computed in one process does not combine cleanly.

TEA measures API response time at the 95th percentile. The histogram is what makes that p95 possible.

## Tasks

- [ ] In `application.properties`, expose `health` and `prometheus`.
- [ ] Set `management.metrics.distribution.percentiles-histogram.http.server.requests=true`.
- [ ] Tag the metrics with the application name, for example `boot.camp`.
- [ ] Restart the backend.
- [ ] Open `http://localhost:8080/actuator/health`. The status should be `UP`.
- [ ] Call `GET /api/test` and `GET /api/products` a few times if those routes exist.
- [ ] Open `http://localhost:8080/actuator/prometheus`. You should see `http_server_requests_seconds_count` and, after the histogram setting, `http_server_requests_seconds_bucket`.

The Angular UI does not call these endpoints. Prometheus does. CORS for the store pages does not need to change for this scrape.
