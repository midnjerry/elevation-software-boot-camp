# Product service

The service is where catalog rules live. The controller asks the service. The service asks the repository.

## Tasks

- [ ] Create `ProductService`.
- [ ] Inject `ProductRepository` into the service.
- [ ] Add a method that returns every product.
- [ ] Add a method that returns one product by id.
- [ ] If the id is missing, fail in a way the controller can turn into 404. Do not return a fake empty product.

The service should not use `HttpServletRequest`, `@GetMapping`, or other web annotations.
