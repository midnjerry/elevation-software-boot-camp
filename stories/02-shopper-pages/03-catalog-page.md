# Catalog page

You are working on the highlighted piece.

```mermaid
flowchart LR
  Router["Router"]:::rest
  Page["Products page"]:::here
  Shared["Store header"]:::rest
  Service["Product API service"]:::rest
  Api["Spring Boot API"]:::rest
  Router --> Page
  Page --> Shared
  Page --> Service --> Api
  classDef here fill:#f6c445,stroke:#8a5a00,stroke-width:3px,color:#1a1a1a
  classDef rest fill:#e7eef6,stroke:#64748b,color:#1a1a1a
```

Match `wireframes/products.md`.

This page component is the landing screen for `/products`. Add the route in `app.routes.ts` so the router can show it. On load, the page asks the product service for the catalog. That call returns an Observable. Subscribe in the page, then store the list, or store an error if the call fails.

## Component files

Create the same three files as the header, this time under `ui/src/app/pages/`:

- TypeScript holds the product list, a loading flag, and an error message. On load it subscribes to the product Observable and stores the result on the class.
- HTML shows the shared header, then the cards. Loop the list with `@for`. Show the empty state and the error state with `@if`. Bind image, name, and price from each product. Each card uses `routerLink` to `/products/:id`.
- CSS lays out the cards. Keep those styles in this page's CSS file.

The HTML reads fields from the TypeScript class. The HTML does not call the API. The service does not know about this page.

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
- [ ] If the Observable errors, show that the catalog could not be loaded. A list call has no `404` for one product. A status of `0` means the API could not be reached.

The page owns loading, the product list, and the error state. The template only displays those values. The service does not know about this page.
