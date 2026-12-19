# Security rules

You are working on the piece with the thicker border. Blue is UI, green is backend, amber is database, and purple is a third-party tool such as the browser or Bruno.

```mermaid
flowchart LR
  Ui["Angular UI"]:::ui
  Security["Spring Security rules"]:::backend
  Auth["AuthController"]:::backend
  Product["ProductController"]:::backend
  Ui --> Security
  Security --> Auth
  Security --> Product
  classDef ui fill:#bfdbfe,stroke:#1d4ed8,color:#1e3a8a
  classDef backend fill:#bbf7d0,stroke:#15803d,color:#14532d
  classDef database fill:#fde68a,stroke:#b45309,color:#78350f
  classDef third fill:#e9d5ff,stroke:#7e22ce,color:#581c87
  classDef current stroke-width:4px
  class Security current
```

## Tasks

- [ ] Create a Spring Security configuration class.
- [ ] Leave these public: `GET /api/test`, `GET /api/products`, `GET /api/products/{id}`, `POST /api/orders`, `GET /api/orders/{id}`, and `POST /api/login`.
- [ ] Require a valid admin token for `POST /api/products`, `PUT /api/products/{id}`, and `DELETE /api/products/{id}`.
- [ ] Require a valid token for `GET /api/me` and for the saved cart endpoints.
- [ ] Read the token from the `Authorization` header.
- [ ] Allow the `Authorization` header in `WebConfig` CORS. The browser will not send that header until CORS allows it. A login or cart call can work in Bruno and still fail in Angular if this header is missing from CORS.
- [ ] Keep CSRF off for this API. The UI is a separate origin and sends a token, not a server session cookie.

A public product read and a protected product write can share `/api/products`. The rule has to look at the HTTP method, not only the path.

When a protected call has no valid token, the API returns `401` before the controller runs. A signed-in shopper who is not an admin, and who tries a product write, can receive `403`. The expected returns on the public calls stay the same: `200`, `201`, `204`, `400`, and `404`.
