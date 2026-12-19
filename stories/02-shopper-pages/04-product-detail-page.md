# Product detail page

Match `wireframes/product-detail.md`.

This page component is the landing screen for `/products/:id`. The router puts the id in the route. The page reads that id, asks the product service for one product, and subscribes to the Observable.

## Tasks

- [ ] Create a product detail page component under `ui/src/app/pages/`.
- [ ] Add `{ path: 'products/:id', component: ... }` in `app.routes.ts`.
- [ ] Inject the activated route and read `:id`.
- [ ] Call the product API service for that id and subscribe to the Observable.
- [ ] Show image, name, price, description, and stock.
- [ ] Add a quantity field that starts at 1.
- [ ] Do not let quantity go below 1 or above stock.
- [ ] Add an **Add to cart** button. It can stay inactive until the cart story, or you can wire it after the cart service exists.
- [ ] If stock is 0, hide **Add to cart** and say the product is out of stock.
- [ ] If the Observable errors with 404, say the product was not found and offer a way back to `/products`.
- [ ] Add **Back to products**, which opens `/products` with the router.
