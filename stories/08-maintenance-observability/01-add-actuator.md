# Add Actuator and Prometheus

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
  class Api current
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
