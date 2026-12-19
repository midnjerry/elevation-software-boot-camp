# Auth service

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
  class Service current
```

## Tasks

- [ ] Create `AuthService`.
- [ ] Inject `UserRepository` and `PasswordEncoder`.
- [ ] Add a login method that loads the user by email and checks the password hash.
- [ ] Create `LoginFailedException`.
- [ ] If the email or password is wrong, throw `LoginFailedException`. Do not say which one was wrong.
- [ ] If login succeeds, create a token the UI can send back later.
- [ ] Add a method that reads a token and returns the current user, or throws when the token is missing or invalid.
- [ ] A simple signed token is enough. JWT is fine. A random token stored in memory is also fine for this local exercise.

The service returns the user and token. It does not build the HTTP response. It throws a custom exception when login fails. The controller catches that exception and returns `401`.
