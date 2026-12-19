# Check the shopper pages

You are working on the piece with the thicker border. Blue is UI, green is backend, amber is database, and purple is a third-party tool such as the browser or Bruno.

```mermaid
flowchart LR
  Browser["Browser"]:::third
  Router["Router"]:::ui
  Page["Shopper pages"]:::ui
  Service["Product API service"]:::ui
  Api["Controllers"]:::backend
  Browser --> Router --> Page --> Service --> Api
  classDef ui fill:#bfdbfe,stroke:#1d4ed8,color:#1e3a8a
  classDef backend fill:#bbf7d0,stroke:#15803d,color:#14532d
  classDef database fill:#fde68a,stroke:#b45309,color:#78350f
  classDef third fill:#e9d5ff,stroke:#7e22ce,color:#581c87
  classDef current stroke-width:4px
  class Page current
```

## Tasks

- [ ] Start the backend and the UI.
- [ ] Open `http://localhost:4200/products`. You should see the 10 seed products.
- [ ] Open one product. You should see its full details.
- [ ] Open `http://localhost:4200/products/999`. You should see the not-found state. That page is handling the API `404`.
- [ ] Open `/`. You should still see the Angular starter page.
- [ ] Open `/api-check`. It should still show `hello world`.
