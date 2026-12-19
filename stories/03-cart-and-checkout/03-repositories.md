# Order repositories

You are working on the highlighted piece.

```mermaid
flowchart LR
  Ui["Angular UI"]:::rest
  Controller["OrderController"]:::rest
  Service["OrderService"]:::rest
  Repo["OrderRepository"]:::here
  Entity["StoreOrder"]:::rest
  Db[("Database")]:::rest
  Ui --> Controller --> Service --> Repo --> Entity --> Db
  classDef here fill:#f6c445,stroke:#8a5a00,stroke-width:3px,color:#1a1a1a
  classDef rest fill:#e7eef6,stroke:#64748b,color:#1a1a1a
```

The repositories load and save order rows. Checkout rules do not belong here.

## Tasks

- [ ] Create `OrderRepository` extending `JpaRepository<StoreOrder, Long>`.
- [ ] Create `OrderItemRepository` if you save items separately. If `StoreOrder` cascades its items, the order repository may be enough.
- [ ] Keep repositories free of checkout rules.
