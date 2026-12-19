# Product API service writes

You are working on the piece with the thicker border. Blue is UI, green is backend, amber is database, and purple is a third-party tool such as the browser or Bruno.

```mermaid
flowchart LR
  Router["Router"]:::ui
  Page["Admin pages"]:::ui
  Shared["Shared component"]:::ui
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
  class Service current
```

Add write methods to the same product service the shopper pages use. Do not create a second product service for admin.

This service is still TypeScript only. It has no HTML and no CSS.

`POST`, `PUT`, and `DELETE` also return Observables. The add, edit, and list pages subscribe to those calls.

A successful create returns `201` and the saved product. A successful update returns `200` and the saved product. A successful delete returns `204` with an empty body, so the delete Observable completes with no product JSON. A second delete of the same id also returns `204`. `400` and `404` arrive as errors on the Observable. Status `0` means the API could not be reached.

## Tasks

- [ ] Add a method that posts a new product and returns an Observable of the saved product.
- [ ] Add a method that puts an updated product and returns an Observable of the saved product.
- [ ] Add a method that deletes a product by id and returns an Observable.
- [ ] Keep using `http://localhost:8080`.
