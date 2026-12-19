# Start and inspect

You are working on the highlighted piece.

```mermaid
flowchart LR
  Ui["Angular UI"]:::rest
  Controller["Controller"]:::rest
  Service["Service"]:::rest
  Repo["Repository"]:::rest
  Entity["Entity"]:::rest
  Db[("Postgres")]:::here
  Ui --> Controller --> Service --> Repo --> Entity --> Db
  classDef here fill:#f6c445,stroke:#8a5a00,stroke-width:3px,color:#1a1a1a
  classDef rest fill:#e7eef6,stroke:#64748b,color:#1a1a1a
```

## Tasks

- [ ] Start the backend.
- [ ] Confirm the app starts without a datasource error.
- [ ] In pgAdmin, open the `bootcamp` database and confirm `product`, `store_order`, and `order_item` exist. Table names may be uppercase or lowercase depending on your entity mapping.
- [ ] Confirm the 10 seed products load when the catalog is empty.
- [ ] Restart the backend and confirm the products are still there.

If you also did the authentication story, confirm the user and cart tables exist too.
