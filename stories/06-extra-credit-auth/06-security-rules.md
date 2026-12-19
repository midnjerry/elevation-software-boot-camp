# Security rules

## Tasks

- [ ] Create a Spring Security configuration class.
- [ ] Leave these public: `GET /api/test`, `GET /api/products`, `GET /api/products/{id}`, `POST /api/orders`, `GET /api/orders/{id}`, and `POST /api/login`.
- [ ] Require a valid admin token for `POST /api/products`, `PUT /api/products/{id}`, and `DELETE /api/products/{id}`.
- [ ] Require a valid token for `GET /api/me` and for the saved cart endpoints.
- [ ] Read the token from the `Authorization` header.
- [ ] Allow the `Authorization` header in `WebConfig` CORS.
- [ ] Keep CSRF off for this API. The UI is a separate origin and sends a token, not a server session cookie.

A public product read and a protected product write can share `/api/products`. The rule has to look at the HTTP method, not only the path.
