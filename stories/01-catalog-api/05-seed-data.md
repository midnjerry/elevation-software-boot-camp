# Seed data

You are working on the highlighted piece.

```mermaid
flowchart LR
  Seeder["Product seeder"]:::here
  Repo["ProductRepository"]:::rest
  Db[("Database")]:::rest
  Seeder --> Repo --> Db
  classDef here fill:#f6c445,stroke:#8a5a00,stroke-width:3px,color:#1a1a1a
  classDef rest fill:#e7eef6,stroke:#64748b,color:#1a1a1a
```

The catalog starts with the 10 products in `products.json`. That file sits at the repo root, next to `backend/` and `ui/`. The backend often starts from the `backend` folder, so the seeder has to open the file from a path that still finds it, such as `../products.json`.

The seeder reads that file and saves the rows through the repository. After that, the catalog lives in the database. The API reads products from the table, not from the JSON file on every request.

Seed only when the table is empty. If you insert on every start, a database that already has the products will get a second copy.

H2 in this project is in memory, so a backend restart empties the table and the seeder runs again. After the Postgres story, the rows stay, and a restart should leave the same 10 products.

## Tasks

- [ ] Create a startup class, such as a `CommandLineRunner`, that runs after the app starts.
- [ ] Read the 10 products from `products.json` at the repo root.
- [ ] If `ProductRepository.count()` is 0, save those products to the database.
- [ ] Copy name, description, price, stock, and image URL from that file.
- [ ] Restart the backend and confirm the table still has 10 products, not 20.

The seeder can use the repository, or a service method that saves products. Keep the 10 rows matching `products.json`. The image files stay in the UI. The database stores the `imageUrl` path.
