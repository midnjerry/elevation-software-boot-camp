# Add to cart

You are working on the piece with the thicker border. Blue is UI, green is backend, amber is database, and purple is a third-party tool such as the browser or Bruno.

```mermaid
flowchart LR
  Page["Product detail page"]:::ui
  Cart["Cart service"]:::ui
  Header["Store header"]:::ui
  Page --> Cart --> Header
  classDef ui fill:#bfdbfe,stroke:#1d4ed8,color:#1e3a8a
  classDef backend fill:#bbf7d0,stroke:#15803d,color:#14532d
  classDef database fill:#fde68a,stroke:#b45309,color:#78350f
  classDef third fill:#e9d5ff,stroke:#7e22ce,color:#581c87
  classDef current stroke-width:4px
  class Cart current
```

The product detail page component already has the product and quantity. Inject the cart service and hand those values to it. The header is a shared component, so it should read the count from the same cart service.

The click handler lives in the page TypeScript. The HTML button calls that method. The header HTML shows the count from the cart service. This add stays in the UI. It does not call the API.

## Tasks

- [ ] On the product detail page, inject the cart service.
- [ ] **Add to cart** sends the current product and quantity to the cart service.
- [ ] The header count updates after the add.
