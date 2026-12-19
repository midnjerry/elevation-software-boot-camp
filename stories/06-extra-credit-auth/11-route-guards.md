# Route guards

You are working on the piece with the thicker border. Blue is UI, green is backend, amber is database, and purple is a third-party tool such as the browser or Bruno.

```mermaid
flowchart LR
  Router["Router guards"]:::ui
  Page["Account and admin pages"]:::ui
  Shared["Shared component"]:::ui
  Service["UI service"]:::ui
  Api["Controllers"]:::backend
  Router --> Page
  Page --> Shared
  Page --> Service --> Api
  classDef ui fill:#bfdbfe,stroke:#1d4ed8,color:#1e3a8a
  classDef backend fill:#bbf7d0,stroke:#15803d,color:#14532d
  classDef database fill:#fde68a,stroke:#b45309,color:#78350f
  classDef third fill:#e9d5ff,stroke:#7e22ce,color:#581c87
  classDef current stroke-width:4px
  class Router current
```

A guard runs before the router shows a page component. Use guards to keep signed-out visitors and shoppers off account and admin routes.

## Tasks

- [ ] Create a route guard that sends a signed-out visitor to `/login`.
- [ ] Create a guard that allows only an admin onto `/admin` and the admin product pages.
- [ ] Put those guards on `/account`, `/admin`, `/admin/products`, `/admin/products/new`, and `/admin/products/:id` in `app.routes.ts`.

The guard protects the pages. The API still has to reject writes without an admin token. A hidden button is not security.
