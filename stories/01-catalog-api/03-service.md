# Product service

You are working on the piece with the thicker border. Blue is UI, green is backend, amber is database, and purple is a third-party tool such as the browser or Bruno.

```mermaid
flowchart LR
  Ui["Angular UI"]:::ui
  Controller["Controller"]:::backend
  Service["ProductService"]:::backend
  Repo["ProductRepository"]:::backend
  Entity["Entity"]:::backend
  Db[("Database")]:::database
  Ui --> Controller --> Service --> Repo --> Entity --> Db
  classDef ui fill:#bfdbfe,stroke:#1d4ed8,color:#1e3a8a
  classDef backend fill:#bbf7d0,stroke:#15803d,color:#14532d
  classDef database fill:#fde68a,stroke:#b45309,color:#78350f
  classDef third fill:#e9d5ff,stroke:#7e22ce,color:#581c87
  classDef current stroke-width:4px
  class Service current
```

The service is where catalog rules live. The controller asks the service. The service asks the repository.

## When the product is missing

If `findById` finds no row, the service should throw a custom exception. Create a class such as `ProductNotFoundException`. The name tells the next reader what failed.

Throw that exception from the service. Do not return `null`, and do not invent an empty product. The controller will catch the exception and return `404`.

The service does not mention `404`. That number is an HTTP status, and the controller owns HTTP.

## Tasks

- [ ] Create `ProductService`.
- [ ] Inject `ProductRepository` into the service.
- [ ] Add a method that returns every product.
- [ ] Add a method that returns one product by id.
- [ ] Create `ProductNotFoundException`.
- [ ] If the id is missing, throw `ProductNotFoundException`. Do not return a fake empty product.

The service should not use `HttpServletRequest`, `@GetMapping`, or other web annotations.
