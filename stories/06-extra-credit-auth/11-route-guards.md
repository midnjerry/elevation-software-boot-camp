# Route guards

A guard runs before the router shows a page component. Use guards to keep signed-out visitors and shoppers off account and admin routes.

## Tasks

- [ ] Create a route guard that sends a signed-out visitor to `/login`.
- [ ] Create a guard that allows only an admin onto `/admin` and the admin product pages.
- [ ] Put those guards on `/account`, `/admin`, `/admin/products`, `/admin/products/new`, and `/admin/products/:id` in `app.routes.ts`.

The guard protects the pages. The API still has to reject writes without an admin token. A hidden button is not security.
