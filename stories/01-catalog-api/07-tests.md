# Catalog API tests

You are working on the piece with the thicker border. Blue is UI, green is backend, amber is database, and purple is a third-party tool such as the browser or Bruno.

```mermaid
flowchart LR
  Test["Catalog tests"]:::backend
  Service["ProductService"]:::backend
  Controller["ProductController"]:::backend
  Db[("H2")]:::database
  Test --> Service
  Test --> Controller --> Db
  classDef ui fill:#bfdbfe,stroke:#1d4ed8,color:#1e3a8a
  classDef backend fill:#bbf7d0,stroke:#15803d,color:#14532d
  classDef database fill:#fde68a,stroke:#b45309,color:#78350f
  classDef third fill:#e9d5ff,stroke:#7e22ce,color:#581c87
  classDef current stroke-width:4px
  class Test current
```

Write these tests as part of this story. See `stories/testing/` for the triangle and the commands.

## Tasks

- [x] Unit test that `ProductService` returns the products from a fake repository.
- [x] Unit test that a missing id throws `ProductNotFoundException`.
- [x] MockMvc test that `GET /api/products` returns `200` and the seeded products.
- [x] MockMvc test that `GET /api/products/{id}` returns `404` for an unknown id.
- [x] Run `./gradlew test` and keep `SampleControllerTests` passing.
