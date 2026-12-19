# Order repositories

You are working on the piece with the thicker border. Blue is UI, green is backend, amber is database, and purple is a third-party tool such as the browser or Bruno.

```mermaid
flowchart LR
  Ui["Angular UI"]:::ui
  Controller["OrderController"]:::backend
  Service["OrderService"]:::backend
  Repo["OrderRepository"]:::backend
  Entity["StoreOrder"]:::backend
  Db[("Database")]:::database
  Ui --> Controller --> Service --> Repo --> Entity --> Db
  classDef ui fill:#bfdbfe,stroke:#1d4ed8,color:#1e3a8a
  classDef backend fill:#bbf7d0,stroke:#15803d,color:#14532d
  classDef database fill:#fde68a,stroke:#b45309,color:#78350f
  classDef third fill:#e9d5ff,stroke:#7e22ce,color:#581c87
  classDef current stroke-width:4px
  class Repo current
```

The repositories load and save order rows. Checkout rules do not belong here.

## Tasks

- [ ] Create `OrderRepository` extending `JpaRepository<StoreOrder, Long>`.
- [ ] Create `OrderItemRepository` if you save items separately. If `StoreOrder` cascades its items, the order repository may be enough.
- [ ] Keep repositories free of checkout rules.
