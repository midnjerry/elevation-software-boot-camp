# Build the dashboard

You are working on the piece with the thicker border. Blue is UI, green is backend, amber is database, and purple is a third-party tool such as the browser or Bruno.

```mermaid
flowchart LR
  Api["Controllers"]:::backend
  Metrics["/actuator/prometheus"]:::backend
  Prom["Prometheus"]:::third
  Graf["Grafana dashboard"]:::third
  Alert["Alert"]:::third
  Api --> Metrics --> Prom --> Graf --> Alert
  classDef ui fill:#bfdbfe,stroke:#1d4ed8,color:#1e3a8a
  classDef backend fill:#bbf7d0,stroke:#15803d,color:#14532d
  classDef database fill:#fde68a,stroke:#b45309,color:#78350f
  classDef third fill:#e9d5ff,stroke:#7e22ce,color:#581c87
  classDef current stroke-width:4px
  class Graf current
```

A dashboard is a set of Prometheus queries. Build one Grafana dashboard for this API. Use a 5 minute window for live panels. Use a longer window, or a since-start view, for the uptime percent.

p50 is the median: half the calls are faster. p90 is the slow tail. TEA scores API speed at p95: 95% of calls must be faster than 2 seconds.

## Tasks

- [ ] Add a panel that shows whether the Prometheus target is up.
- [ ] Add a panel for uptime percent over the time you have been measuring: up minutes divided by total minutes, times 100. Mark the TEA line at 99.9%.
- [ ] Add a panel for request rate: `sum(rate(http_server_requests_seconds_count[5m]))`.
- [ ] Add a panel for `5xx` error ratio: `5xx` rate divided by total request rate.
- [ ] Add a panel for `4xx` count or rate. Label it as client and expected API errors, not as outages.
- [ ] Add a panel for p50: `histogram_quantile(0.50, sum by (le) (rate(http_server_requests_seconds_bucket[5m])))`.
- [ ] Add a panel for p90: `histogram_quantile(0.90, sum by (le) (rate(http_server_requests_seconds_bucket[5m])))`.
- [ ] Add a panel for API p95: `histogram_quantile(0.95, sum by (le) (rate(http_server_requests_seconds_bucket[5m])))`. Draw the TEA line at 2 seconds.
- [ ] Generate traffic from the UI or Bruno and confirm the panels move.

Keep `4xx` and `5xx` on separate panels. A missing product is a `404`. A crashed order write is a `5xx`. Those are different maintenance problems.

Page load is a browser measure, not a Prometheus API timer. After the dashboard works, open `/products`, one product, `/cart`, and `/checkout` and note whether desktop load stays under 4 seconds. If the mobile story is done, check the same pages at about 375px and use the 3 second mobile target.
