# Login, account, and admin panel

Match `wireframes/login.md`, `wireframes/account.md`, and `wireframes/admin.md`.

Each of these screens is a page component with its own route. Login and account call the auth service and subscribe to the Observables. After login, the router opens `/account`.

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
