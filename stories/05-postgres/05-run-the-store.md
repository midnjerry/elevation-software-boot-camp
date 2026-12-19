# Run the store against Postgres

You are working on the piece with the thicker border. Blue is UI, green is backend, amber is database, and purple is a third-party tool such as the browser or Bruno.

```mermaid
flowchart LR
  Ui["Angular UI"]:::ui
  Api["Controllers"]:::backend
  Services["Services"]:::backend
  Db[("Postgres")]:::database
  Ui --> Api --> Services --> Db
  classDef ui fill:#bfdbfe,stroke:#1d4ed8,color:#1e3a8a
  classDef backend fill:#bbf7d0,stroke:#15803d,color:#14532d
  classDef database fill:#fde68a,stroke:#b45309,color:#78350f
  classDef third fill:#e9d5ff,stroke:#7e22ce,color:#581c87
  classDef current stroke-width:4px
  class Db current
```

## Tasks

- [ ] Open `/products` and confirm the catalog loads.
- [ ] Place an order and open the confirmation page.
- [ ] Add, edit, and delete a product from the admin pages.
- [ ] Restart the backend and confirm the order and catalog changes are still there.
- [ ] Repeat the catalog check from your Netlify branch site after Chrome **Allow**.
- [ ] If login is in place, sign in, add a cart item, restart the backend, sign in again, and confirm the cart is still there.
