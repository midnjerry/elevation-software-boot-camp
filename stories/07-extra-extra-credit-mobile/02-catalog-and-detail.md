# Catalog and product detail

You are working on the highlighted piece.

```mermaid
flowchart LR
  Router["Router"]:::rest
  Page["Catalog and detail pages"]:::here
  Shared["Shared component"]:::rest
  Service["UI service"]:::rest
  Api["Spring Boot API"]:::rest
  Router --> Page
  Page --> Shared
  Page --> Service --> Api
  classDef here fill:#f6c445,stroke:#8a5a00,stroke-width:3px,color:#1a1a1a
  classDef rest fill:#e7eef6,stroke:#64748b,color:#1a1a1a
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
