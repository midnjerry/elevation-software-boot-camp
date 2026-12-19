# Spring Boot integration tests

You are working on the piece with the thicker border. Blue is UI, green is backend, amber is database, and purple is a third-party tool such as the browser or Bruno.

```mermaid
flowchart LR
  Test["MockMvc test"]:::backend
  Controller["Controller"]:::backend
  Service["Service"]:::backend
  Repo["Repository"]:::backend
  Db[("H2")]:::database
  Test --> Controller --> Service --> Repo --> Db
  classDef ui fill:#bfdbfe,stroke:#1d4ed8,color:#1e3a8a
  classDef backend fill:#bbf7d0,stroke:#15803d,color:#14532d
  classDef database fill:#fde68a,stroke:#b45309,color:#78350f
  classDef third fill:#e9d5ff,stroke:#7e22ce,color:#581c87
  classDef current stroke-width:4px
  class Controller current
```

Integration tests sit in the middle of the triangle. Use fewer of them. They check that a request reaches the controller, the service, and the database, and that the HTTP response is right.

Assert the expected REST return: the status code, and the JSON when the endpoint has a body. `GET` success is `200`. Create success is `201`. Delete success is `204`. A bad body is `400`. A missing id is `404`. A missing token is `401`.

Those failure statuses prove the controller caught the custom exception. If the test sees `500`, the exception escaped.

`SampleControllerTests` is the example already in the project. It uses `@SpringBootTest` and `MockMvc` to call `GET /api/test`.

## Tasks

- [ ] Add a MockMvc test that `GET /api/products` returns the seeded products.
- [ ] Add a MockMvc test that `GET /api/products/{id}` returns 404 for an unknown id.
- [ ] Add a MockMvc test that `POST /api/orders` with a bad quantity returns 400.
- [ ] Add a MockMvc test that a valid order returns the new id.
- [ ] Add a MockMvc test that product create, update, and delete return the expected status.
- [ ] Add a MockMvc test that a second `DELETE` of the same product id still returns `204`.
- [ ] If you add authentication, test that a product write without an admin token is rejected, and that login returns a token.

Do not copy every unit-test case into MockMvc. One success and one failure per route is enough.

These tests can use the in-memory H2 database. They should not depend on a running Postgres server.
