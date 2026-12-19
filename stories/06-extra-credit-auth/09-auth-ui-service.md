# Auth service in the UI

You are working on the piece with the thicker border. Blue is UI, green is backend, amber is database, and purple is a third-party tool such as the browser or Bruno.

```mermaid
flowchart LR
  Router["Router"]:::ui
  Page["Login and account pages"]:::ui
  Shared["Shared component"]:::ui
  Service["Auth and cart API services"]:::ui
  Api["Controllers"]:::backend
  Router --> Page
  Page --> Shared
  Page --> Service --> Api
  classDef ui fill:#bfdbfe,stroke:#1d4ed8,color:#1e3a8a
  classDef backend fill:#bbf7d0,stroke:#15803d,color:#14532d
  classDef database fill:#fde68a,stroke:#b45309,color:#78350f
  classDef third fill:#e9d5ff,stroke:#7e22ce,color:#581c87
  classDef current stroke-width:4px
  class Service current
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
