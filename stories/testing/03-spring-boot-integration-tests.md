# Spring Boot integration tests

Integration tests sit in the middle of the triangle. Use fewer of them. They check that a request reaches the controller, the service, and the database, and that the HTTP response is right.

`SampleControllerTests` is the example already in the project. It uses `@SpringBootTest` and `MockMvc` to call `GET /api/test`.

## Tasks

- [ ] Add a MockMvc test that `GET /api/products` returns the seeded products.
- [ ] Add a MockMvc test that `GET /api/products/{id}` returns 404 for an unknown id.
- [ ] Add a MockMvc test that `POST /api/orders` with a bad quantity returns 400.
- [ ] Add a MockMvc test that a valid order returns the new id.
- [ ] Add a MockMvc test that product create, update, and delete return the expected status.
- [ ] If you add authentication, test that a product write without an admin token is rejected, and that login returns a token.

Do not copy every unit-test case into MockMvc. One success and one failure per route is enough.

These tests can use the in-memory H2 database. They should not depend on a running Postgres server.
