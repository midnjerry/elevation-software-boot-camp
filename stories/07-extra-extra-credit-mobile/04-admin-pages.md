# Admin pages

You are working on the piece with the thicker border. Blue is UI, green is backend, amber is database, and purple is a third-party tool such as the browser or Bruno.

```mermaid
flowchart LR
  Router["Router"]:::ui
  Page["Admin pages"]:::ui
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

The admin product table is wide. On a phone, show each product as a stacked row with Edit and Delete. Forms should stack.

Change the admin page CSS files. Keep the desktop table in the wide layout. The TypeScript still loads, saves, and deletes products.

## Tasks

- [ ] On a phone, show each admin product as a stacked block: image, name, price, stock, **Edit**, **Delete**.
- [ ] Keep search and **Add product** usable on a narrow screen.
- [ ] Make the delete confirmation fit a phone screen.
- [ ] Stack add and edit fields.
- [ ] Keep **Save** and **Cancel** large enough to tap.
- [ ] Keep the desktop table when the screen is wide enough.
