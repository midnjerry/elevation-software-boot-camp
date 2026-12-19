# Product repository writes

You are working on the highlighted piece.

```mermaid
flowchart LR
  Ui["Angular UI"]:::rest
  Controller["ProductController"]:::rest
  Service["ProductService"]:::rest
  Repo["ProductRepository"]:::here
  Entity["Product"]:::rest
  Db[("Database")]:::rest
  Ui --> Controller --> Service --> Repo --> Entity --> Db
  classDef here fill:#f6c445,stroke:#8a5a00,stroke-width:3px,color:#1a1a1a
  classDef rest fill:#e7eef6,stroke:#64748b,color:#1a1a1a
```

`JpaRepository` already has `save()` and `delete()`. You should not need new repository methods for add, edit, or delete.

## Tasks

- [ ] Confirm `ProductRepository` still only talks to the database.
- [ ] Leave validation out of the repository.
