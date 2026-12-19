# Expose metrics and histograms

You are working on the piece with the thicker border. Blue is UI, green is backend, amber is database, and purple is a third-party tool such as the browser or Bruno.

```mermaid
flowchart LR
  Api["Controllers"]:::backend
  Metrics["/actuator/prometheus"]:::backend
  Prom["Prometheus"]:::third
  Graf["Grafana"]:::third
  Alert["Alert"]:::third
  Api --> Metrics --> Prom --> Graf --> Alert
  classDef ui fill:#bfdbfe,stroke:#1d4ed8,color:#1e3a8a
  classDef backend fill:#bbf7d0,stroke:#15803d,color:#14532d
  classDef database fill:#fde68a,stroke:#b45309,color:#78350f
  classDef third fill:#e9d5ff,stroke:#7e22ce,color:#581c87
  classDef current stroke-width:4px
  class Metrics current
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
