# Check the auth API

You are working on the highlighted piece.

```mermaid
flowchart LR
  Bruno["Bruno"]:::rest
  Security["Spring Security"]:::rest
  Controller["AuthController"]:::here
  Bruno --> Security --> Controller
  classDef here fill:#f6c445,stroke:#8a5a00,stroke-width:3px,color:#1a1a1a
  classDef rest fill:#e7eef6,stroke:#64748b,color:#1a1a1a
```

Use Bruno. For `/api/me` and product writes, send the header `Authorization: Bearer <token>`.

`POST /api/login` sends JSON with `email` and `password`, and `Content-Type: application/json`.

## Tasks

- [ ] `POST /api/login` with the seed admin returns status `200`, a token, and `ADMIN`.
- [ ] A wrong password returns status `401`. If you see `500`, the controller did not catch `LoginFailedException`.
- [ ] `GET /api/me` with the token returns status `200`, the admin email, and the role.
- [ ] `GET /api/me` with no token returns status `401`.
- [ ] `POST /api/products` without a token returns status `401`.
- [ ] `POST /api/products` with the admin token returns status `201`.
- [ ] `GET /api/products` still returns status `200` with no token.
