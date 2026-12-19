# Run Prometheus and Grafana

You are working on the highlighted piece.

```mermaid
flowchart LR
  Api["Spring Boot API"]:::rest
  Metrics["/actuator/prometheus"]:::rest
  Prom["Prometheus"]:::here
  Graf["Grafana"]:::here
  Alert["Alert"]:::rest
  Api --> Metrics --> Prom --> Graf --> Alert
  classDef here fill:#f6c445,stroke:#8a5a00,stroke-width:3px,color:#1a1a1a
  classDef rest fill:#e7eef6,stroke:#64748b,color:#1a1a1a
```

Prometheus pulls metrics from the API on a timer and stores them. Grafana reads Prometheus and draws the charts. Both are free.

Use one path. Docker Compose is shorter if Docker Desktop can run on your machine. If Docker Desktop is blocked, install the Windows builds instead. The Spring Boot API keeps running with Gradle or IntelliJ either way.

## Path A: Docker Compose

- [ ] Install Docker Desktop if it is not already on your machine. It is free for this local use.
- [ ] Add a Compose file that starts Prometheus and Grafana.
- [ ] Point Prometheus at `host.docker.internal:8080` with metrics path `/actuator/prometheus`. That host name is how a container reaches the API on your machine.
- [ ] Scrape every 15 seconds.
- [ ] Publish Prometheus on `http://localhost:9090` and Grafana on `http://localhost:3000`.
- [ ] Start the stack with Docker Compose.
- [ ] In Grafana, add Prometheus as a data source. From Grafana in Docker, the Prometheus URL is the Compose service name, such as `http://prometheus:9090`.

## Path B: Windows, without Docker

- [ ] Download the Windows Prometheus zip from [https://prometheus.io/download/](https://prometheus.io/download/).
- [ ] Unzip it to a folder on your machine.
- [ ] Edit `prometheus.yml` so Prometheus scrapes `localhost:8080` with metrics path `/actuator/prometheus` every 15 seconds.
- [ ] From that folder, start `prometheus.exe`.
- [ ] Open `http://localhost:9090`.
- [ ] Download the Grafana Windows installer from [https://grafana.com/grafana/download](https://grafana.com/grafana/download). Choose the Windows standalone or installer build.
- [ ] Install Grafana and open `http://localhost:3000`.
- [ ] In Grafana, add Prometheus as a data source at `http://localhost:9090`. Native installs both use localhost, so Grafana does not need a Docker service name.

A minimal native `prometheus.yml` looks like this:

```yaml
global:
  scrape_interval: 15s

scrape_configs:
  - job_name: bootcamp
    metrics_path: /actuator/prometheus
    static_configs:
      - targets: ["localhost:8080"]
```

## Both paths

- [ ] Open the Prometheus targets page and confirm the Spring Boot target is up.
- [ ] Keep the backend running while Prometheus scrapes. If the target is down, Grafana will have no request metrics.

Stop Prometheus and Grafana when you are done for the day. With Compose, stop the stack. Without Docker, close `prometheus.exe` and stop the Grafana service or window.
