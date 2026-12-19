# Shopper page tests

You are working on the highlighted piece.

```mermaid
flowchart LR
  Test["Angular unit test"]:::here
  Page["Shopper pages"]:::rest
  Service["Product API service"]:::rest
  Fake["Fake service or HttpClient"]:::rest
  Test --> Page --> Service --> Fake
  classDef here fill:#f6c445,stroke:#8a5a00,stroke-width:3px,color:#1a1a1a
  classDef rest fill:#e7eef6,stroke:#64748b,color:#1a1a1a
```

Write these tests as part of this story. Do not start the real backend.

## Tasks

- [ ] Test the product API service with a fake `HttpClient`. A list call emits the products. A missing product emits an error with status `404`.
- [ ] Test that the products page shows the products from a fake service.
- [ ] Test that the products page shows the empty state, and the could-not-load state when the call fails.
- [ ] Test that the product detail page shows one product, and shows not found when the fake service errors with `404`.
- [ ] Run `npm test` and keep `app.spec.ts` passing.
