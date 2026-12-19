# Order service

You are working on the piece with the thicker border. Blue is UI, green is backend, amber is database, and purple is a third-party tool such as the browser or Bruno.

```mermaid
flowchart LR
  Ui["Angular UI"]:::ui
  Controller["OrderController"]:::backend
  Service["OrderService"]:::backend
  Repo["OrderRepository"]:::backend
  Entity["Entity"]:::backend
  Db[("Database")]:::database
  Ui --> Controller --> Service --> Repo --> Entity --> Db
  classDef ui fill:#bfdbfe,stroke:#1d4ed8,color:#1e3a8a
  classDef backend fill:#bbf7d0,stroke:#15803d,color:#14532d
  classDef database fill:#fde68a,stroke:#b45309,color:#78350f
  classDef third fill:#e9d5ff,stroke:#7e22ce,color:#581c87
  classDef current stroke-width:4px
  class Service current
```

The service places the order. This is the class that checks stock, computes totals, and writes the rows.

Placing an order is a create. Each successful call writes a new order and reduces stock. The service should treat every valid call as a new order. The checkout page is responsible for sending that call once.

## Tasks

- [ ] Create `OrderService`.
- [ ] Inject the order repository, the product repository, and any item repository you created.
- [ ] Add a method that accepts name, email, address, and the cart lines: product id and quantity.
- [ ] Create `InvalidOrderException` and `OrderNotFoundException`.
- [ ] Reject the order when name, email, or address is blank. Throw `InvalidOrderException`.
- [ ] Reject the order when there are no items. Throw `InvalidOrderException`.
- [ ] Load each product. Reject the order when a product is missing or quantity is above stock. Throw `InvalidOrderException`.
- [ ] Compute each line total from the current product price and quantity.
- [ ] Compute the order total from the line totals.
- [ ] Save the order and its items.
- [ ] Reduce each product's stock by the quantity ordered.
- [ ] Return the saved order, including its new id.
- [ ] Add a method that returns one order by id, including items.
- [ ] If that id is missing, throw `OrderNotFoundException`.

The service throws the custom exception. It does not return `400` or `404`. The controller catches the exception and chooses the status.

Do this work in one service call so a failed order does not leave stock half-updated. `@Transactional` on the service method is the usual way to do that.
