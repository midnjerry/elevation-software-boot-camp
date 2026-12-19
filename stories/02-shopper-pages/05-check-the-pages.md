# Check the shopper pages

You are working on the highlighted piece.

```mermaid
flowchart LR
  Browser["Browser"]:::rest
  Router["Router"]:::rest
  Page["Shopper pages"]:::here
  Service["Product API service"]:::rest
  Api["Spring Boot API"]:::rest
  Browser --> Router --> Page --> Service --> Api
  classDef here fill:#f6c445,stroke:#8a5a00,stroke-width:3px,color:#1a1a1a
  classDef rest fill:#e7eef6,stroke:#64748b,color:#1a1a1a
```

## Tasks

- [ ] Start the backend and the UI.
- [ ] Open `http://localhost:4200/products`. You should see the 10 seed products.
- [ ] Open one product. You should see its full details.
- [ ] Open `http://localhost:4200/products/999`. You should see the not-found state. That page is handling the API `404`.
- [ ] Open `/`. You should still see the Angular starter page.
- [ ] Open `/api-check`. It should still show `hello world`.
