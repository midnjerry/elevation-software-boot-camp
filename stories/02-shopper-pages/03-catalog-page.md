# Catalog page

Match `wireframes/products.md`.

This page component is the landing screen for `/products`. Add the route in `app.routes.ts` so the router can show it. On load, the page asks the product service for the catalog. That call returns an Observable. Subscribe in the page, then store the list, or store an error if the call fails.

## Tasks

- [ ] Create a products page component under `ui/src/app/pages/`.
- [ ] Add `{ path: 'products', component: ... }` in `app.routes.ts`.
- [ ] Inject the product API service into the page.
- [ ] On load, subscribe to the product list Observable and store the list on the page.
- [ ] Show every product: image, name, and price.
- [ ] Use the `imageUrl` from the API as the image path.
- [ ] Make each card open `/products/:id` with `routerLink`.
- [ ] If stock is 0, keep the product visible and mark it out of stock.
- [ ] If the list is empty, show that no products are available.
- [ ] If the Observable errors, show that the catalog could not be loaded.

The page owns loading, the product list, and the error state. The template only displays those values. The service does not know about this page.
