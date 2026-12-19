# Admin tests

You are working on the piece with the thicker border. Blue is UI, green is backend, amber is database, and purple is a third-party tool such as the browser or Bruno.

```mermaid
flowchart LR
  Test["Admin tests"]:::backend
  Service["ProductService"]:::backend
  Page["Admin pages"]:::ui
  Test --> Service
  Test --> Page
  classDef ui fill:#bfdbfe,stroke:#1d4ed8,color:#1e3a8a
  classDef backend fill:#bbf7d0,stroke:#15803d,color:#14532d
  classDef database fill:#fde68a,stroke:#b45309,color:#78350f
  classDef third fill:#e9d5ff,stroke:#7e22ce,color:#581c87
  classDef current stroke-width:4px
  class Test current
```

Write these tests as part of this story.

## Tasks

- [ ] Unit test that create and update throw `InvalidProductException` for a blank name, a negative price, and bad stock.
- [ ] Unit test that update changes the existing product.
- [ ] Unit test that delete of a missing id does not throw.
- [ ] MockMvc test that create returns `201`, update returns `200`, and delete returns `204`.
- [ ] MockMvc test that a second delete of the same id still returns `204`.
- [ ] Test that the admin list filters by name and asks before delete.
- [ ] Test that the add and edit pages block save until name, price, and stock are valid.
- [ ] Run `./gradlew test` and `npm test`.
