# Header

You are working on the piece with the thicker border. Blue is UI, green is backend, amber is database, and purple is a third-party tool such as the browser or Bruno.

```mermaid
flowchart LR
  Router["Router"]:::ui
  Page["Shopper pages"]:::ui
  Shared["Store header"]:::ui
  Service["Auth and cart services"]:::ui
  Api["Controllers"]:::backend
  Router --> Page
  Page --> Shared
  Page --> Service --> Api
  classDef ui fill:#bfdbfe,stroke:#1d4ed8,color:#1e3a8a
  classDef backend fill:#bbf7d0,stroke:#15803d,color:#14532d
  classDef database fill:#fde68a,stroke:#b45309,color:#78350f
  classDef third fill:#e9d5ff,stroke:#7e22ce,color:#581c87
  classDef current stroke-width:4px
  class Shared current
```

The store header is still a shared component. After login it also needs to know whether someone is signed in. Read that from the auth service. Read the cart count from the cart service.

Update the header TypeScript to read those services, the header HTML to show **Login** or **Account** with `@if`, and the header CSS only if the new links need spacing. The header still has no route of its own.

## Tasks

- [ ] Show **Login** in the store header when signed out. It opens `/login` with `routerLink`.
- [ ] Show **Account** when signed in. It opens `/account` with `routerLink`.
- [ ] Keep the cart count in the header. After login, that count comes from the restored saved cart.
