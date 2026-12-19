# Create the database

You are working on the piece with the thicker border. Blue is UI, green is backend, amber is database, and purple is a third-party tool such as the browser or Bruno.

```mermaid
flowchart LR
  Ui["Angular UI"]:::ui
  Controller["Controller"]:::backend
  Service["Service"]:::backend
  Repo["Repository"]:::backend
  Entity["Entity"]:::backend
  Db[("bootcamp database")]:::database
  Ui --> Controller --> Service --> Repo --> Entity --> Db
  classDef ui fill:#bfdbfe,stroke:#1d4ed8,color:#1e3a8a
  classDef backend fill:#bbf7d0,stroke:#15803d,color:#14532d
  classDef database fill:#fde68a,stroke:#b45309,color:#78350f
  classDef third fill:#e9d5ff,stroke:#7e22ce,color:#581c87
  classDef current stroke-width:4px
  class Db current
```

## Tasks

- [ ] Open pgAdmin and connect as `postgres` with password `postgres`.
- [ ] Create a database named `bootcamp`.
- [ ] Use the `postgres` user for this local exercise.
- [ ] Write down the connection: host `localhost`, port `5432`, database `bootcamp`, username `postgres`, password `postgres`.

You do not need to create the tables by hand. Hibernate can create them from the entities, the same way it did with H2.
