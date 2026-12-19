# User entity and repository

You are working on the highlighted piece.

```mermaid
flowchart LR
  Ui["Angular UI"]:::rest
  Controller["AuthController"]:::rest
  Service["AuthService"]:::rest
  Repo["UserRepository"]:::here
  Entity["AppUser"]:::here
  Db[("Database")]:::rest
  Ui --> Controller --> Service --> Repo --> Entity --> Db
  classDef here fill:#f6c445,stroke:#8a5a00,stroke-width:3px,color:#1a1a1a
  classDef rest fill:#e7eef6,stroke:#64748b,color:#1a1a1a
```

## Tasks

- [ ] Create `AppUser`, or another name that is not the reserved word `User` if your database objects to it.
- [ ] Add id, email, password hash, and role.
- [ ] Use roles such as `ADMIN` and `SHOPPER`.
- [ ] Create `UserRepository` extending `JpaRepository`.
- [ ] Add a finder by email. Login needs that lookup.

The repository loads and saves users. Password checks belong in the auth service.
