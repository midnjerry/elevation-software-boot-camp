# Auth service in the UI

Login, current user, and saved cart are API calls. Put them in services. Page components inject those services and subscribe to the Observables.

## Tasks

- [ ] Create an auth service in `ui/src/app/services/`.
- [ ] Add a login method that posts to `http://localhost:8080/api/login` and returns an Observable.
- [ ] Store the token in the UI after success, for example in `localStorage`.
- [ ] Add a method that gets `/api/me` with the `Authorization` header and returns an Observable.
- [ ] Add a logout method that clears the token.
- [ ] Expose whether someone is signed in, and whether that user is an admin.
- [ ] Add the token to admin product writes in the product API service.
- [ ] Create a cart API service, or add cart methods to an existing service, for `GET /api/cart` and `PUT /api/cart`. Those methods also return Observables.
