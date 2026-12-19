# Product repository

You are working on the piece with the thicker border. Blue is UI, green is backend, amber is database, and purple is a third-party tool such as the browser or Bruno.

```mermaid
flowchart LR
  Ui["Angular UI"]:::ui
  Controller["Controller"]:::backend
  Service["Service"]:::backend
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

The repository is the only class that talks to the product table. Spring Data JPA writes the common queries for you.

## Tasks

- [ ] Create `ProductRepository`.
- [ ] Make it an interface that extends `JpaRepository<Product, Long>`.
- [ ] Do not add query methods unless you need one. `findAll()` and `findById()` are already included.

You should not write SQL for this task. If the repository is doing validation or HTTP work, that logic belongs in the service or controller.
