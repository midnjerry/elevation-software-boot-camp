# Product repository

You are working on the highlighted piece.

```mermaid
flowchart LR
  Ui["Angular UI"]:::rest
  Controller["Controller"]:::rest
  Service["Service"]:::rest
  Repo["ProductRepository"]:::here
  Entity["Product"]:::rest
  Db[("Database")]:::rest
  Ui --> Controller --> Service --> Repo --> Entity --> Db
  classDef here fill:#f6c445,stroke:#8a5a00,stroke-width:3px,color:#1a1a1a
  classDef rest fill:#e7eef6,stroke:#64748b,color:#1a1a1a
```

The repository is the only class that talks to the product table. Spring Data JPA writes the common queries for you.

## Tasks

- [ ] Create `ProductRepository`.
- [ ] Make it an interface that extends `JpaRepository<Product, Long>`.
- [ ] Do not add query methods unless you need one. `findAll()` and `findById()` are already included.

You should not write SQL for this task. If the repository is doing validation or HTTP work, that logic belongs in the service or controller.
