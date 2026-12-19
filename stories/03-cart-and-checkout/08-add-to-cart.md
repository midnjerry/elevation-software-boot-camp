# Add to cart

You are working on the highlighted piece.

```mermaid
flowchart LR
  Page["Product detail page"]:::rest
  Cart["Cart service"]:::here
  Header["Store header"]:::rest
  Page --> Cart --> Header
  classDef here fill:#f6c445,stroke:#8a5a00,stroke-width:3px,color:#1a1a1a
  classDef rest fill:#e7eef6,stroke:#64748b,color:#1a1a1a
```

The product detail page component already has the product and quantity. Inject the cart service and hand those values to it. The header is a shared component, so it should read the count from the same cart service.

The click handler lives in the page TypeScript. The HTML button calls that method. The header HTML shows the count from the cart service. This add stays in the UI. It does not call the API.

## Tasks

- [ ] On the product detail page, inject the cart service.
- [ ] **Add to cart** sends the current product and quantity to the cart service.
- [ ] The header count updates after the add.
