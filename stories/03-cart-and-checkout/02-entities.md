# Order entities

You are working on the highlighted piece.

```mermaid
flowchart LR
  Ui["Angular UI"]:::rest
  Controller["OrderController"]:::rest
  Service["OrderService"]:::rest
  Repo["OrderRepository"]:::rest
  Entity["StoreOrder and OrderItem"]:::here
  Db[("Database")]:::rest
  Ui --> Controller --> Service --> Repo --> Entity --> Db
  classDef here fill:#f6c445,stroke:#8a5a00,stroke-width:3px,color:#1a1a1a
  classDef rest fill:#e7eef6,stroke:#64748b,color:#1a1a1a
```

An order has shipping details and a total. Each order item points at one product and stores the quantity and the price at checkout.

## Tasks

- [ ] Create `StoreOrder` with id, customer name, email, address, and total.
- [ ] Create `OrderItem` with id, order, product, quantity, and price.
- [ ] Map the relationships so one order has many items.
- [ ] Keep the product id on the item. Also save the price on the item, so a later product price change does not rewrite old orders.

Use `StoreOrder` for the entity name. `Order` is a reserved word in SQL.
