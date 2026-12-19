# Login, account, and admin panel

You are working on the piece with the thicker border. Blue is UI, green is backend, amber is database, and purple is a third-party tool such as the browser or Bruno.

```mermaid
flowchart LR
  Router["Router"]:::ui
  Page["Login, account, admin panel"]:::ui
  Shared["Shared component"]:::ui
  Service["Auth service"]:::ui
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

Match `wireframes/login.md`, `wireframes/account.md`, and `wireframes/admin.md`.

Each of these screens is a page component with its own route. Login and account call the auth service and subscribe to the Observables. After login, the router opens `/account`.

## Component files

Each page has the same three files:

- TypeScript holds the form or the loaded user, subscribes to the auth Observables, and asks the router to change pages.
- HTML shows the fields, buttons, and messages for that screen. Bind the login fields to the class. Use `@if` to show **Admin panel** only for an admin, and to show the shopper message on `/admin`.
- CSS styles that page in its own CSS file.

A failed login returns `401` on the Observable. Stay on `/login` and show that the email or password is wrong. Disable **Sign in** while the request is in flight.

## Tasks

- [ ] Create the login page component and add `{ path: 'login', component: ... }` in `app.routes.ts`.
- [ ] Require email and password.
- [ ] On success, subscribe to the login Observable, save the cart, then open `/account` with the router.
- [ ] On error, stay on `/login` and show that the email or password is wrong.
- [ ] Create the account page component and add `{ path: 'account', component: ... }`.
- [ ] Subscribe to `/api/me` and show email and role.
- [ ] Show **Admin panel** only for an admin. It opens `/admin` with the router.
- [ ] **Log out** clears the token and the UI cart, then opens `/products`.
- [ ] Create the admin panel page component and add `{ path: 'admin', component: ... }`.
- [ ] **Manage products** opens `/admin/products` with the router.
- [ ] A signed-in shopper who opens `/admin` sees that the panel is only for admins.
