# Admin tests

You are working on the highlighted piece.

```mermaid
flowchart LR
  Test["Admin tests"]:::here
  Service["ProductService"]:::rest
  Page["Admin pages"]:::rest
  Test --> Service
  Test --> Page
  classDef here fill:#f6c445,stroke:#8a5a00,stroke-width:3px,color:#1a1a1a
  classDef rest fill:#e7eef6,stroke:#64748b,color:#1a1a1a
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
