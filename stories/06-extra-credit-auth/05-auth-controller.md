# Auth controller

You are working on the piece with the thicker border. Blue is UI, green is backend, amber is database, and purple is a third-party tool such as the browser or Bruno.

```mermaid
flowchart LR
  Ui["Angular UI"]:::ui
  Controller["AuthController"]:::backend
  Service["AuthService"]:::backend
  Repo["UserRepository"]:::backend
  Entity["Entity"]:::backend
  Db[("Database")]:::database
  Ui --> Controller --> Service --> Repo --> Entity --> Db
  classDef ui fill:#bfdbfe,stroke:#1d4ed8,color:#1e3a8a
  classDef backend fill:#bbf7d0,stroke:#15803d,color:#14532d
  classDef database fill:#fde68a,stroke:#b45309,color:#78350f
  classDef third fill:#e9d5ff,stroke:#7e22ce,color:#581c87
  classDef current stroke-width:4px
  class Controller current
```

## REST

- `POST /api/login` accepts email and password and returns a token. It does not create a user. Repeating a successful login with the same credentials issues a token again.
- `GET /api/me` reads the current user from the token.

`GET /api/me` is safe and idempotent. It does not change the user.

A failed login returns `401`. Do not say whether the email or the password was wrong.

## Expected returns

| Request | Success | Failure |
| --- | --- | --- |
| `POST /api/login` | `200` and JSON with `token`, `email`, and `role` | `401` when the email or password is wrong |
| `GET /api/me` | `200` and JSON with `email` and `role` | `401` when the token is missing or invalid |

Send the token on later calls as `Authorization: Bearer <token>`.

## Catch the custom exception

`AuthService` throws `LoginFailedException` when the email or password is wrong. Catch that in `POST /api/login` and return `401`.

If the token check lives in the controller or in Spring Security, a missing or invalid token still returns `401`. If `AuthService` throws for a bad token, catch that exception in `GET /api/me` and return `401`.

Catch the exception in this controller. Do not add a global handler class. An uncaught exception becomes `500`, and the login page cannot say that sign-in failed.

## Tasks

- [ ] Create `AuthController`.
- [ ] Inject `AuthService`.
- [ ] Add `POST /api/login` with email and password.
- [ ] Return status `200` and the token, email, and role on success.
- [ ] Catch `LoginFailedException` and return `401`.
- [ ] Add `GET /api/me` that returns status `200` and the current user's email and role.
- [ ] Return `401` from `/api/me` when the token is missing or invalid.
