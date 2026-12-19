# Auth service

You are working on the highlighted piece.

```mermaid
flowchart LR
  Ui["Angular UI"]:::rest
  Controller["AuthController"]:::rest
  Service["AuthService"]:::here
  Repo["UserRepository"]:::rest
  Entity["AppUser"]:::rest
  Db[("Database")]:::rest
  Ui --> Controller --> Service --> Repo --> Entity --> Db
  classDef here fill:#f6c445,stroke:#8a5a00,stroke-width:3px,color:#1a1a1a
  classDef rest fill:#e7eef6,stroke:#64748b,color:#1a1a1a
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
