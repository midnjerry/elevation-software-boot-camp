# Check metrics and alerts

You are working on the piece with the thicker border. Blue is UI, green is backend, amber is database, and purple is a third-party tool such as the browser or Bruno.

```mermaid
flowchart LR
  Check["Bruno and Grafana"]:::third
  Api["Controllers"]:::backend
  Metrics["/actuator/prometheus"]:::backend
  Prom["Prometheus"]:::third
  Graf["Grafana"]:::third
  Alert["Alert"]:::third
  Check --> Api --> Metrics --> Prom --> Graf --> Alert
  classDef ui fill:#bfdbfe,stroke:#1d4ed8,color:#1e3a8a
  classDef backend fill:#bbf7d0,stroke:#15803d,color:#14532d
  classDef database fill:#fde68a,stroke:#b45309,color:#78350f
  classDef third fill:#e9d5ff,stroke:#7e22ce,color:#581c87
  classDef current stroke-width:4px
  class Api current
```

Use Bruno, the UI, Prometheus, and Grafana. Confirm the happy path, an expected `4xx`, a real `5xx`, API p95, and a down API.

## Tasks

- [ ] Keep the backend, Prometheus, and Grafana running. Use the Docker path or the native Windows path from the run task.
- [ ] Call `GET /api/test` and a product read several times. Request rate, p50, p90, and API p95 should move.
- [ ] Confirm API p95 is under 2 seconds while the local API is healthy.
- [ ] Call a missing product or order id. The `4xx` panel should move. No Severity 1 alert should fire.
- [ ] Cause one real `5xx` on catalog or checkout, then remove that failure. A temporary throw that you delete after the check is enough. Do not leave a crash endpoint in the API.
- [ ] Confirm the `5xx` panel moves, and that a continuing core-route failure can raise Severity 2.
- [ ] Stop the backend. After 2 minutes, Grafana should fire the Severity 1 down alert.
- [ ] Start the backend again. The target should return to up.
- [ ] Open `/products` and one product page. Note whether desktop load stays under 4 seconds.
- [ ] Run `./gradlew test` and `npm test`. The store tests should still pass.
- [ ] Open the store UI. It should still talk only to the `/api` routes.

If you added the optional Mailpit contact point, confirm the Severity 1 or Severity 2 alert can land in the Mailpit inbox with the TEA target in the message.
