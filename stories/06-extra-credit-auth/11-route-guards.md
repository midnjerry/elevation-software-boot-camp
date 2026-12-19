# Route guards

You are working on the highlighted piece.

```mermaid
flowchart LR
  Router["Router guards"]:::here
  Page["Account and admin pages"]:::rest
  Shared["Shared component"]:::rest
  Service["UI service"]:::rest
  Api["Spring Boot API"]:::rest
  Router --> Page
  Page --> Shared
  Page --> Service --> Api
  classDef here fill:#f6c445,stroke:#8a5a00,stroke-width:3px,color:#1a1a1a
  classDef rest fill:#e7eef6,stroke:#64748b,color:#1a1a1a
```

A guard runs before the router shows a page component. Use guards to keep signed-out visitors and shoppers off account and admin routes.

## Tasks

- [ ] Create a route guard that sends a signed-out visitor to `/login`.
- [ ] Create a guard that allows only an admin onto `/admin` and the admin product pages.
- [ ] Put those guards on `/account`, `/admin`, `/admin/products`, `/admin/products/new`, and `/admin/products/:id` in `app.routes.ts`.

The guard protects the pages. The API still has to reject writes without an admin token. A hidden button is not security.
