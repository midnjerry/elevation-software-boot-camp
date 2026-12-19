# Catalog and product detail

You are working on the piece with the thicker border. Blue is UI, green is backend, amber is database, and purple is a third-party tool such as the browser or Bruno.

```mermaid
flowchart LR
  Router["Router"]:::ui
  Page["Catalog and detail pages"]:::ui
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

On a desktop the catalog can stay in columns. On a phone it should drop to one or two cards per row. Product detail should stack the image above the name, price, and Add to cart.

Change the catalog and detail CSS files. The page TypeScript still loads the same data. The HTML still shows the same fields.

## Tasks

- [ ] Let the product grid use fewer columns as the screen gets narrower.
- [ ] Keep image, name, and price readable on one card.
- [ ] Make the whole card easy to tap.
- [ ] On product detail, stack the image above the product text on a phone.
- [ ] Keep quantity and **Add to cart** easy to tap.
- [ ] Keep **Back to products** visible.
