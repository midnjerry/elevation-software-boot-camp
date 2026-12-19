# Header

You are working on the highlighted piece.

```mermaid
flowchart LR
  Router["Router"]:::rest
  Page["Shopper pages"]:::rest
  Shared["Store header"]:::here
  Service["Auth and cart services"]:::rest
  Api["Spring Boot API"]:::rest
  Router --> Page
  Page --> Shared
  Page --> Service --> Api
  classDef here fill:#f6c445,stroke:#8a5a00,stroke-width:3px,color:#1a1a1a
  classDef rest fill:#e7eef6,stroke:#64748b,color:#1a1a1a
```

The store header is still a shared component. After login it also needs to know whether someone is signed in. Read that from the auth service. Read the cart count from the cart service.

Update the header TypeScript to read those services, the header HTML to show **Login** or **Account** with `@if`, and the header CSS only if the new links need spacing. The header still has no route of its own.

## Tasks

- [ ] Show **Login** in the store header when signed out. It opens `/login` with `routerLink`.
- [ ] Show **Account** when signed in. It opens `/account` with `routerLink`.
- [ ] Keep the cart count in the header. After login, that count comes from the restored saved cart.
