# Point Spring Boot at Postgres

You are working on the piece with the thicker border. Blue is UI, green is backend, amber is database, and purple is a third-party tool such as the browser or Bruno.

```mermaid
flowchart LR
  Api["Spring Boot"]:::backend
  Props["application.properties"]:::backend
  Db[("Postgres")]:::database
  Api --> Props --> Db
  classDef ui fill:#bfdbfe,stroke:#1d4ed8,color:#1e3a8a
  classDef backend fill:#bbf7d0,stroke:#15803d,color:#14532d
  classDef database fill:#fde68a,stroke:#b45309,color:#78350f
  classDef third fill:#e9d5ff,stroke:#7e22ce,color:#581c87
  classDef current stroke-width:4px
  class Props current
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
