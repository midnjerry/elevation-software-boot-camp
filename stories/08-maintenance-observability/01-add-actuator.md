# Add Actuator and Prometheus

You are working on the highlighted piece.

```mermaid
flowchart LR
  Api["Spring Boot API"]:::here
  Metrics["/actuator/prometheus"]:::rest
  Prom["Prometheus"]:::rest
  Graf["Grafana"]:::rest
  Alert["Alert"]:::rest
  Api --> Metrics --> Prom --> Graf --> Alert
  classDef here fill:#f6c445,stroke:#8a5a00,stroke-width:3px,color:#1a1a1a
  classDef rest fill:#e7eef6,stroke:#64748b,color:#1a1a1a
```

Spring Boot Actuator adds operations endpoints. Micrometer records the metrics. The Prometheus registry writes those metrics in the format Prometheus scrapes.

Spring Boot already times every controller call as `http.server.requests`, tagged with method, route, and status. You do not write a timer in each controller.

## Tasks

- [ ] Open `backend/build.gradle`.
- [ ] Add `org.springframework.boot:spring-boot-starter-actuator`.
- [ ] Add `io.micrometer:micrometer-registry-prometheus`.
- [ ] Reload Gradle and start the backend again.
- [ ] Leave the product, order, and auth layers as they are. Metrics sit beside those layers. They do not replace them.

If the authentication story is in place, keep `/actuator/health` and `/actuator/prometheus` reachable for the local Prometheus scrape. Do not require a shopper token for those two endpoints.
