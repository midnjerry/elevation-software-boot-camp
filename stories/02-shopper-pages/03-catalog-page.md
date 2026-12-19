# Catalog page

You are working on the piece with the thicker border. Blue is UI, green is backend, amber is database, and purple is a third-party tool such as the browser or Bruno.

```mermaid
flowchart LR
  Router["Router"]:::ui
  Page["Products page"]:::ui
  Shared["Store header"]:::ui
  Service["Product API service"]:::ui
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
