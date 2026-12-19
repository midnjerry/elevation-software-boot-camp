# Cart and checkout tests

You are working on the highlighted piece.

```mermaid
flowchart LR
  Test["Story tests"]:::here
  Service["OrderService and cart service"]:::rest
  Page["Cart and checkout pages"]:::rest
  Test --> Service
  Test --> Page
  classDef here fill:#f6c445,stroke:#8a5a00,stroke-width:3px,color:#1a1a1a
  classDef rest fill:#e7eef6,stroke:#64748b,color:#1a1a1a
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
