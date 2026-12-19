# Login, account, and admin panel

You are working on the highlighted piece.

```mermaid
flowchart LR
  Router["Router"]:::rest
  Page["Login, account, admin panel"]:::here
  Shared["Shared component"]:::rest
  Service["Auth service"]:::rest
  Api["Spring Boot API"]:::rest
  Router --> Page
  Page --> Shared
  Page --> Service --> Api
  classDef here fill:#f6c445,stroke:#8a5a00,stroke-width:3px,color:#1a1a1a
  classDef rest fill:#e7eef6,stroke:#64748b,color:#1a1a1a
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
