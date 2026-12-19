# Auth service in the UI

You are working on the highlighted piece.

```mermaid
flowchart LR
  Router["Router"]:::rest
  Page["Login and account pages"]:::rest
  Shared["Shared component"]:::rest
  Service["Auth and cart API services"]:::here
  Api["Spring Boot API"]:::rest
  Router --> Page
  Page --> Shared
  Page --> Service --> Api
  classDef here fill:#f6c445,stroke:#8a5a00,stroke-width:3px,color:#1a1a1a
  classDef rest fill:#e7eef6,stroke:#64748b,color:#1a1a1a
```

Login, current user, and saved cart are API calls. Put them in services. Page components inject those services and subscribe to the Observables.

These services are TypeScript only. They have no HTML and no CSS.

A successful login returns `200` and a token. A wrong password returns `401`, which arrives as an error on the Observable. `GET /api/me` and the cart calls send `Authorization: Bearer <token>`. A missing token returns `401`. `PUT /api/cart` returns `200` and the saved cart.

## Tasks

- [ ] Create an auth service in `ui/src/app/services/`.
- [ ] Add a login method that posts to `http://localhost:8080/api/login` and returns an Observable.
- [ ] Store the token in the UI after success, for example in `localStorage`.
- [ ] Add a method that gets `/api/me` with the `Authorization` header and returns an Observable.
- [ ] Add a logout method that clears the token.
- [ ] Expose whether someone is signed in, and whether that user is an admin.
- [ ] Add the token to admin product writes in the product API service.
- [ ] Create a cart API service, or add cart methods to an existing service, for `GET /api/cart` and `PUT /api/cart`. Those methods also return Observables.
