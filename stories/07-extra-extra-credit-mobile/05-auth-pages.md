# Login, account, and admin panel

You are working on the highlighted piece.

```mermaid
flowchart LR
  Router["Router"]:::rest
  Page["Login, account, admin panel"]:::here
  Shared["Shared component"]:::rest
  Service["UI service"]:::rest
  Api["Spring Boot API"]:::rest
  Router --> Page
  Page --> Shared
  Page --> Service --> Api
  classDef here fill:#f6c445,stroke:#8a5a00,stroke-width:3px,color:#1a1a1a
  classDef rest fill:#e7eef6,stroke:#64748b,color:#1a1a1a
```

Do this task only if the authentication story is in place.

Change the login, account, and admin panel CSS files so those pages read in one column on a phone. The TypeScript and the routes stay the same.

## Tasks

- [ ] Stack the login fields and **Sign in**.
- [ ] Let the account page read in one column.
- [ ] Keep **Admin panel** and **Log out** large enough to tap.
- [ ] Let the admin panel read in one column.
- [ ] Keep **Manage products** large enough to tap.
