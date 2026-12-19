# Header

The store header is still a shared component. After login it also needs to know whether someone is signed in. Read that from the auth service. Read the cart count from the cart service.

## Tasks

- [ ] Show **Login** in the store header when signed out. It opens `/login` with `routerLink`.
- [ ] Show **Account** when signed in. It opens `/account` with `routerLink`.
- [ ] Keep the cart count in the header. After login, that count comes from the restored saved cart.
