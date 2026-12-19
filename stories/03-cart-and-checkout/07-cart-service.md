# Cart service

You are working on the piece with the thicker border. Blue is UI, green is backend, amber is database, and purple is a third-party tool such as the browser or Bruno.

```mermaid
flowchart LR
  Router["Router"]:::ui
  Page["Cart and checkout pages"]:::ui
  Shared["Shared component"]:::ui
  Service["Cart service"]:::ui
  Api["No API yet"]:::ui
  Router --> Page
  Page --> Shared
  Page --> Service --> Api
  classDef ui fill:#bfdbfe,stroke:#1d4ed8,color:#1e3a8a
  classDef backend fill:#bbf7d0,stroke:#15803d,color:#14532d
  classDef database fill:#fde68a,stroke:#b45309,color:#78350f
  classDef third fill:#e9d5ff,stroke:#7e22ce,color:#581c87
  classDef current stroke-width:4px
  class Service current
```

The cart lives in the Angular UI until checkout. This service does not call the API. Guest checkout uses this UI cart only. The authentication story later saves the cart after login.

This is a UI service, not an API service. It holds state that several pages need: the product detail page adds items, the cart page edits them, checkout reads them, and the header shows the count. Keep that state in one injectable service so those page components stay in sync.

The cart service is TypeScript only. It has no HTML and no CSS. The cart page component will show the items.

## Tasks

- [ ] Create a cart service in `ui/src/app/services/`.
- [ ] Mark it `@Injectable({ providedIn: 'root' })`.
- [ ] Store items in the UI: product id, name, price, image, quantity, and stock.
- [ ] Add a method that adds a product and quantity.
- [ ] If the product is already in the cart, increase the quantity, still not above stock.
- [ ] Add a method that changes quantity. Keep it between 1 and stock.
- [ ] Add a method that removes an item.
- [ ] Add a method that clears the cart.
- [ ] Expose the item count for the header.
- [ ] Expose the order total.

Pages inject this service. They do not keep their own copy of the cart.
