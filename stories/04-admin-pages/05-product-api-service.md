# Product API service writes

Add write methods to the same product service the shopper pages use. Do not create a second product service for admin.

`POST`, `PUT`, and `DELETE` also return Observables. The add, edit, and list pages subscribe to those calls.

## Tasks

- [ ] Add a method that posts a new product and returns an Observable of the saved product.
- [ ] Add a method that puts an updated product and returns an Observable of the saved product.
- [ ] Add a method that deletes a product by id and returns an Observable.
- [ ] Keep using `http://localhost:8080`.
