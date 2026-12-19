# Run the store against Postgres

You are working on the highlighted piece.

```mermaid
flowchart LR
  Ui["Angular UI"]:::rest
  Api["Spring Boot API"]:::rest
  Db[("Postgres")]:::here
  Ui --> Api --> Db
  classDef here fill:#f6c445,stroke:#8a5a00,stroke-width:3px,color:#1a1a1a
  classDef rest fill:#e7eef6,stroke:#64748b,color:#1a1a1a
```

## Tasks

- [ ] Open `/products` and confirm the catalog loads.
- [ ] Place an order and open the confirmation page.
- [ ] Add, edit, and delete a product from the admin pages.
- [ ] Restart the backend and confirm the order and catalog changes are still there.
- [ ] Repeat the catalog check from your Netlify branch site after Chrome **Allow**.
- [ ] If login is in place, sign in, add a cart item, restart the backend, sign in again, and confirm the cart is still there.
