# Shopper page tests

You are working on the piece with the thicker border. Blue is UI, green is backend, amber is database, and purple is a third-party tool such as the browser or Bruno.

```mermaid
flowchart LR
  Test["Angular unit test"]:::ui
  Page["Shopper pages"]:::ui
  Service["Product API service"]:::ui
  Fake["Fake service or HttpClient"]:::ui
  Test --> Page --> Service --> Fake
  classDef ui fill:#bfdbfe,stroke:#1d4ed8,color:#1e3a8a
  classDef backend fill:#bbf7d0,stroke:#15803d,color:#14532d
  classDef database fill:#fde68a,stroke:#b45309,color:#78350f
  classDef third fill:#e9d5ff,stroke:#7e22ce,color:#581c87
  classDef current stroke-width:4px
  class Test current
```

Write these tests as part of this story. Do not start the real backend.

## Tasks

- [ ] Test the product API service with a fake `HttpClient`. A list call emits the products. A missing product emits an error with status `404`.
- [ ] Test that the products page shows the products from a fake service.
- [ ] Test that the products page shows the empty state, and the could-not-load state when the call fails.
- [ ] Test that the product detail page shows one product, and shows not found when the fake service errors with `404`.
- [ ] Run `npm test` and keep `app.spec.ts` passing.
