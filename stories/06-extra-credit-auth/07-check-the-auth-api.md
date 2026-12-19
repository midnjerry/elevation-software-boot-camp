# Check the auth API

You are working on the piece with the thicker border. Blue is UI, green is backend, amber is database, and purple is a third-party tool such as the browser or Bruno.

```mermaid
flowchart LR
  Bruno["Bruno"]:::third
  Security["Spring Security"]:::backend
  Controller["AuthController"]:::backend
  Bruno --> Security --> Controller
  classDef ui fill:#bfdbfe,stroke:#1d4ed8,color:#1e3a8a
  classDef backend fill:#bbf7d0,stroke:#15803d,color:#14532d
  classDef database fill:#fde68a,stroke:#b45309,color:#78350f
  classDef third fill:#e9d5ff,stroke:#7e22ce,color:#581c87
  classDef current stroke-width:4px
  class Controller current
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
