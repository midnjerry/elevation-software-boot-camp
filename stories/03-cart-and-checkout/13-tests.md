# Cart and checkout tests

You are working on the piece with the thicker border. Blue is UI, green is backend, amber is database, and purple is a third-party tool such as the browser or Bruno.

```mermaid
flowchart LR
  Test["Story tests"]:::backend
  OrderService["OrderService"]:::backend
  CartService["Cart service"]:::ui
  Page["Cart and checkout pages"]:::ui
  Test --> OrderService
  Test --> CartService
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

- [ ] Unit test that `OrderService` throws `InvalidOrderException` for a blank field, an empty cart, and a quantity above stock.
- [ ] Unit test that a missing order id throws `OrderNotFoundException`.
- [ ] Unit test that a valid order saves the line price and reduces stock.
- [ ] MockMvc test that a bad quantity returns `400`, and a valid order returns `201` and an id.
- [ ] Test the UI cart service: add, change quantity, block a quantity above stock, remove, clear, and total.
- [ ] Test that the cart page shows line totals and disables checkout when the cart is empty.
- [ ] Test that the checkout page shows a field error and does not place an order until name, email, and address are valid.
- [ ] Run `./gradlew test` and `npm test`.
