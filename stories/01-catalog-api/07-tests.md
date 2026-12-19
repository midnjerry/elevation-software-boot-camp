# Catalog API tests

You are working on the highlighted piece.

```mermaid
flowchart LR
  Test["Catalog tests"]:::here
  Service["ProductService"]:::rest
  Controller["ProductController"]:::rest
  Db[("H2")]:::rest
  Test --> Service
  Test --> Controller --> Db
  classDef here fill:#f6c445,stroke:#8a5a00,stroke-width:3px,color:#1a1a1a
  classDef rest fill:#e7eef6,stroke:#64748b,color:#1a1a1a
```

Write these tests as part of this story. See `stories/testing/` for the triangle and the commands.

## Tasks

- [ ] Unit test that `ProductService` returns the products from a fake repository.
- [ ] Unit test that a missing id throws `ProductNotFoundException`.
- [ ] MockMvc test that `GET /api/products` returns `200` and the seeded products.
- [ ] MockMvc test that `GET /api/products/{id}` returns `404` for an unknown id.
- [ ] Run `./gradlew test` and keep `SampleControllerTests` passing.
