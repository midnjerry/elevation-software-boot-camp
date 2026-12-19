# Seed users

You are working on the highlighted piece.

```mermaid
flowchart LR
  Seeder["User seeder"]:::here
  Repo["UserRepository"]:::rest
  Db[("Database")]:::rest
  Seeder --> Repo --> Db
  classDef here fill:#f6c445,stroke:#8a5a00,stroke-width:3px,color:#1a1a1a
  classDef rest fill:#e7eef6,stroke:#64748b,color:#1a1a1a
```

## Tasks

- [ ] Seed one admin user when the user table is empty.
- [ ] Hash the seed password with the `PasswordEncoder` before saving.
- [ ] Write the seed email and password in this story or in the backend README so a reviewer can sign in.
- [ ] Optionally seed one shopper user so `/account` can be tried without admin rights.
