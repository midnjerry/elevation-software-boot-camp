# Seed data

You are working on the piece with the thicker border. Blue is UI, green is backend, amber is database, and purple is a third-party tool such as the browser or Bruno.

```mermaid
flowchart LR
  Seeder["Product seeder"]:::backend
  Repo["ProductRepository"]:::backend
  Db[("Database")]:::database
  Seeder --> Repo --> Db
  classDef ui fill:#bfdbfe,stroke:#1d4ed8,color:#1e3a8a
  classDef backend fill:#bbf7d0,stroke:#15803d,color:#14532d
  classDef database fill:#fde68a,stroke:#b45309,color:#78350f
  classDef third fill:#e9d5ff,stroke:#7e22ce,color:#581c87
  classDef current stroke-width:4px
  class Seeder current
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
