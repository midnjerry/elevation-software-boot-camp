# Order entities

You are working on the piece with the thicker border. Blue is UI, green is backend, amber is database, and purple is a third-party tool such as the browser or Bruno.

```mermaid
flowchart LR
  Ui["Angular UI"]:::ui
  Controller["OrderController"]:::backend
  Service["OrderService"]:::backend
  Repo["OrderRepository"]:::backend
  Entity["StoreOrder and OrderItem"]:::backend
  Db[("Database")]:::database
  Ui --> Controller --> Service --> Repo --> Entity --> Db
  classDef ui fill:#bfdbfe,stroke:#1d4ed8,color:#1e3a8a
  classDef backend fill:#bbf7d0,stroke:#15803d,color:#14532d
  classDef database fill:#fde68a,stroke:#b45309,color:#78350f
  classDef third fill:#e9d5ff,stroke:#7e22ce,color:#581c87
  classDef current stroke-width:4px
  class Entity current
```

An order has shipping details and a total. Each order item points at one product and stores the quantity and the price at checkout.

## Tasks

- [ ] Create `StoreOrder` with id, customer name, email, address, and total.
- [ ] Create `OrderItem` with id, order, product, quantity, and price.
- [ ] Map the relationships so one order has many items.
- [ ] Keep the product id on the item. Also save the price on the item, so a later product price change does not rewrite old orders.

Use `StoreOrder` for the entity name. `Order` is a reserved word in SQL.
