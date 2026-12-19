# Save the cart after login

The shopper should not have to press a save button. Login and every later cart change keep the saved cart in sync.

The cart service still holds the items the pages display. After login, it also asks the cart API service to load and save. Those HTTP calls return Observables. Subscribe in the cart service or in the page that started the change, then update the UI cart from the result.

## Tasks

- [ ] After a successful login, send the current guest cart to the API and merge it with the saved cart.
- [ ] Replace the UI cart with the cart the API returns.
- [ ] Update the header count from that restored cart.
- [ ] While signed in, save the cart after add, quantity change, remove, and clear.
- [ ] On app start, if a token is already stored, subscribe to `/api/me` and then `GET /api/cart`.
- [ ] After a successful checkout, clear the saved cart as well as the UI cart.
- [ ] On logout, clear the UI cart. Leave the saved cart on the server for the next login.
- [ ] If a cart save Observable errors, keep the UI cart and show that the cart could not be saved.

A guest still uses the UI cart only. Do not call `/api/cart` until someone is signed in.
