# Order API service

Checkout and confirmation call the API through this service. The page components should not call `HttpClient` themselves.

`POST` and `GET` both return Observables. The checkout page subscribes to the place-order call. The confirmation page subscribes to the load-order call.

## Tasks

- [ ] Create an order API service in `ui/src/app/services/`.
- [ ] Mark it `@Injectable({ providedIn: 'root' })`.
- [ ] Inject `HttpClient`.
- [ ] Add a method that posts the checkout body to `http://localhost:8080/api/orders` and returns an Observable of the saved order.
- [ ] Add a method that gets `http://localhost:8080/api/orders/{id}` and returns an Observable of that order.
