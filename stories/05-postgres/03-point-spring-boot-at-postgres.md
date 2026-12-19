# Point Spring Boot at Postgres

You are working on the highlighted piece.

```mermaid
flowchart LR
  Api["Spring Boot"]:::rest
  Props["application.properties"]:::here
  Db[("Postgres")]:::rest
  Api --> Props --> Db
  classDef here fill:#f6c445,stroke:#8a5a00,stroke-width:3px,color:#1a1a1a
  classDef rest fill:#e7eef6,stroke:#64748b,color:#1a1a1a
```

The Postgres driver is already in `backend/build.gradle`. Change the datasource settings in `application.properties`.

## Tasks

- [ ] Set `spring.datasource.url` to `jdbc:postgresql://localhost:5432/bootcamp`.
- [ ] Set `spring.datasource.username` to `postgres`.
- [ ] Set `spring.datasource.password` to `postgres`.
- [ ] Remove the H2 driver class line, or replace it with the Postgres driver.
- [ ] Leave `spring.jpa.hibernate.ddl-auto=update` so Hibernate can create missing tables.
- [ ] You can turn off the H2 console. It only applies to H2.

Keep a copy of the H2 settings in comments if you want a way back. The running app should use Postgres.
