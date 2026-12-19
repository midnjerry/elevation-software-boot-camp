# Start and inspect

You are working on the piece with the thicker border. Blue is UI, green is backend, amber is database, and purple is a third-party tool such as the browser or Bruno.

```mermaid
flowchart LR
  Ui["Angular UI"]:::ui
  Controller["Controller"]:::backend
  Service["Service"]:::backend
  Repo["Repository"]:::backend
  Entity["Entity"]:::backend
  Db[("Postgres")]:::database
  Ui --> Controller --> Service --> Repo --> Entity --> Db
  classDef ui fill:#bfdbfe,stroke:#1d4ed8,color:#1e3a8a
  classDef backend fill:#bbf7d0,stroke:#15803d,color:#14532d
  classDef database fill:#fde68a,stroke:#b45309,color:#78350f
  classDef third fill:#e9d5ff,stroke:#7e22ce,color:#581c87
  classDef current stroke-width:4px
  class Db current
```

## Tasks

- [ ] Start the backend.
- [ ] Confirm the app starts without a datasource error.
- [ ] In pgAdmin, open the `bootcamp` database and confirm `product`, `store_order`, and `order_item` exist. Table names may be uppercase or lowercase depending on your entity mapping.
- [ ] Confirm the 10 seed products load when the catalog is empty.
- [ ] Restart the backend and confirm the products are still there.

If you also did the authentication story, confirm the user and cart tables exist too.
