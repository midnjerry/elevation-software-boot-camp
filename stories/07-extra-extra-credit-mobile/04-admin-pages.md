# Admin pages

You are working on the highlighted piece.

```mermaid
flowchart LR
  Router["Router"]:::rest
  Page["Admin pages"]:::here
  Shared["Shared component"]:::rest
  Service["UI service"]:::rest
  Api["Spring Boot API"]:::rest
  Router --> Page
  Page --> Shared
  Page --> Service --> Api
  classDef here fill:#f6c445,stroke:#8a5a00,stroke-width:3px,color:#1a1a1a
  classDef rest fill:#e7eef6,stroke:#64748b,color:#1a1a1a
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
