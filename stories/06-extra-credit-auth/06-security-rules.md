# Security rules

You are working on the highlighted piece.

```mermaid
flowchart LR
  Ui["Angular UI"]:::rest
  Security["Spring Security rules"]:::here
  Auth["AuthController"]:::rest
  Product["ProductController"]:::rest
  Ui --> Security
  Security --> Auth
  Security --> Product
  classDef here fill:#f6c445,stroke:#8a5a00,stroke-width:3px,color:#1a1a1a
  classDef rest fill:#e7eef6,stroke:#64748b,color:#1a1a1a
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
