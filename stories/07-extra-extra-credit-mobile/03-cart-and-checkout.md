# Cart, checkout, and confirmation

You are working on the piece with the thicker border. Blue is UI, green is backend, amber is database, and purple is a third-party tool such as the browser or Bruno.

```mermaid
flowchart LR
  Router["Router"]:::ui
  Page["Cart, checkout, confirmation"]:::ui
  Shared["Shared component"]:::ui
  Service["UI service"]:::ui
  Api["Controllers"]:::backend
  Router --> Page
  Page --> Shared
  Page --> Service --> Api
  classDef ui fill:#bfdbfe,stroke:#1d4ed8,color:#1e3a8a
  classDef backend fill:#bbf7d0,stroke:#15803d,color:#14532d
  classDef database fill:#fde68a,stroke:#b45309,color:#78350f
  classDef third fill:#e9d5ff,stroke:#7e22ce,color:#581c87
  classDef current stroke-width:4px
  class Page current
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
