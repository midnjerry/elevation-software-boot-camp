# Cart, checkout, and confirmation

You are working on the highlighted piece.

```mermaid
flowchart LR
  Router["Router"]:::rest
  Page["Cart, checkout, confirmation"]:::here
  Shared["Shared component"]:::rest
  Service["UI service"]:::rest
  Api["Spring Boot API"]:::rest
  Router --> Page
  Page --> Shared
  Page --> Service --> Api
  classDef here fill:#f6c445,stroke:#8a5a00,stroke-width:3px,color:#1a1a1a
  classDef rest fill:#e7eef6,stroke:#64748b,color:#1a1a1a
```

A wide cart table does not fit a phone. Stack each cart item. Stack checkout fields. Keep the total and the main button easy to reach.

Change the cart, checkout, and confirmation CSS files. The TypeScript still reads the cart and places the order. The HTML still has the same buttons and fields.

## Tasks

- [ ] On a phone, show each cart item as a stacked block: image, name, price, quantity, line total, **Remove**.
- [ ] Keep quantity controls large enough to tap.
- [ ] Keep **Checkout** visible without sideways scrolling.
- [ ] Stack checkout labels and fields.
- [ ] Put the order summary above or below the form, not beside it, on a phone.
- [ ] Stack **Place order** and **Back to cart**.
- [ ] Let the confirmation page read cleanly in one column.
