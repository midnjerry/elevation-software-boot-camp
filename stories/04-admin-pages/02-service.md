# Product service writes

The service decides whether a write is allowed, then asks the repository to save or delete.

## Tasks

- [ ] Add a create method on `ProductService`.
- [ ] Add an update method that takes the id and the new field values.
- [ ] Add a delete method that takes the id.
- [ ] Require a name.
- [ ] Require price to be zero or more.
- [ ] Require stock to be a whole number, zero or more.
- [ ] Description and image URL may be empty.
- [ ] If update or delete cannot find the id, fail in a way the controller can turn into 404.
- [ ] On update, change the existing row. Do not insert a second product with a new id.
