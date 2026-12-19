# Spring Boot integration tests

You are working on the highlighted piece.

```mermaid
flowchart LR
  Test["MockMvc test"]:::rest
  Controller["Controller"]:::here
  Service["Service"]:::rest
  Repo["Repository"]:::rest
  Db[("H2")]:::rest
  Test --> Controller --> Service --> Repo --> Db
  classDef here fill:#f6c445,stroke:#8a5a00,stroke-width:3px,color:#1a1a1a
  classDef rest fill:#e7eef6,stroke:#64748b,color:#1a1a1a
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
