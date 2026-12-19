# Create the database

You are working on the highlighted piece.

```mermaid
flowchart LR
  Ui["Angular UI"]:::rest
  Controller["Controller"]:::rest
  Service["Service"]:::rest
  Repo["Repository"]:::rest
  Entity["Entity"]:::rest
  Db[("bootcamp database")]:::here
  Ui --> Controller --> Service --> Repo --> Entity --> Db
  classDef here fill:#f6c445,stroke:#8a5a00,stroke-width:3px,color:#1a1a1a
  classDef rest fill:#e7eef6,stroke:#64748b,color:#1a1a1a
```

## Tasks

- [ ] Open pgAdmin and connect as `postgres` with password `postgres`.
- [ ] Create a database named `bootcamp`.
- [ ] Use the `postgres` user for this local exercise.
- [ ] Write down the connection: host `localhost`, port `5432`, database `bootcamp`, username `postgres`, password `postgres`.

You do not need to create the tables by hand. Hibernate can create them from the entities, the same way it did with H2.
