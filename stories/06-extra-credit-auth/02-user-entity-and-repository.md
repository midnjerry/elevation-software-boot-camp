# User entity and repository

You are working on the piece with the thicker border. Blue is UI, green is backend, amber is database, and purple is a third-party tool such as the browser or Bruno.

```mermaid
flowchart LR
  Ui["Angular UI"]:::ui
  Controller["AuthController"]:::backend
  Service["AuthService"]:::backend
  Repo["UserRepository"]:::backend
  Entity["AppUser"]:::backend
  Db[("Database")]:::database
  Ui --> Controller --> Service --> Repo --> Entity --> Db
  classDef ui fill:#bfdbfe,stroke:#1d4ed8,color:#1e3a8a
  classDef backend fill:#bbf7d0,stroke:#15803d,color:#14532d
  classDef database fill:#fde68a,stroke:#b45309,color:#78350f
  classDef third fill:#e9d5ff,stroke:#7e22ce,color:#581c87
  classDef current stroke-width:4px
  class Repo current
  class Entity current
```

## Tasks

- [ ] Create `AppUser`, or another name that is not the reserved word `User` if your database objects to it.
- [ ] Add id, email, password hash, and role.
- [ ] Use roles such as `ADMIN` and `SHOPPER`.
- [ ] Create `UserRepository` extending `JpaRepository`.
- [ ] Add a finder by email. Login needs that lookup.

The repository loads and saves users. Password checks belong in the auth service.
