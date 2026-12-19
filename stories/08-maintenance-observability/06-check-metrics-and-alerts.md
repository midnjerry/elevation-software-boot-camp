# Check metrics and alerts

You are working on the highlighted piece.

```mermaid
flowchart LR
  Check["Bruno and Grafana"]:::rest
  Api["Spring Boot API"]:::here
  Metrics["/actuator/prometheus"]:::rest
  Prom["Prometheus"]:::rest
  Graf["Grafana"]:::rest
  Alert["Alert"]:::rest
  Check --> Api --> Metrics --> Prom --> Graf --> Alert
  classDef here fill:#f6c445,stroke:#8a5a00,stroke-width:3px,color:#1a1a1a
  classDef rest fill:#e7eef6,stroke:#64748b,color:#1a1a1a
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
