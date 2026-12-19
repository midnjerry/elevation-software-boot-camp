# Login, account, and admin panel

You are working on the piece with the thicker border. Blue is UI, green is backend, amber is database, and purple is a third-party tool such as the browser or Bruno.

```mermaid
flowchart LR
  Router["Router"]:::ui
  Page["Login, account, admin panel"]:::ui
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
  class Page current
```

Do this task only if the authentication story is in place.

Change the login, account, and admin panel CSS files so those pages read in one column on a phone. The TypeScript and the routes stay the same.

## Tasks

- [ ] Stack the login fields and **Sign in**.
- [ ] Let the account page read in one column.
- [ ] Keep **Admin panel** and **Log out** large enough to tap.
- [ ] Let the admin panel read in one column.
- [ ] Keep **Manage products** large enough to tap.
