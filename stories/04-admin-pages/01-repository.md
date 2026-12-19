# Product repository writes

You are working on the piece with the thicker border. Blue is UI, green is backend, amber is database, and purple is a third-party tool such as the browser or Bruno.

```mermaid
flowchart LR
  Ui["Angular UI"]:::ui
  Controller["ProductController"]:::backend
  Service["ProductService"]:::backend
  Repo["ProductRepository"]:::backend
  Entity["Product"]:::backend
  Db[("Database")]:::database
  Ui --> Controller --> Service --> Repo --> Entity --> Db
  classDef ui fill:#bfdbfe,stroke:#1d4ed8,color:#1e3a8a
  classDef backend fill:#bbf7d0,stroke:#15803d,color:#14532d
  classDef database fill:#fde68a,stroke:#b45309,color:#78350f
  classDef third fill:#e9d5ff,stroke:#7e22ce,color:#581c87
  classDef current stroke-width:4px
  class Repo current
```

`JpaRepository` already has `save()` and `delete()`. You should not need new repository methods for add, edit, or delete.

## Tasks

- [ ] Confirm `ProductRepository` still only talks to the database.
- [ ] Leave validation out of the repository.
