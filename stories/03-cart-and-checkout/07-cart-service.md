# Cart service

The cart lives in the Angular UI until checkout. This service does not call the API. Guest checkout uses this UI cart only. The authentication story later saves the cart after login.

This is a UI service, not an API service. It holds state that several pages need: the product detail page adds items, the cart page edits them, checkout reads them, and the header shows the count. Keep that state in one injectable service so those page components stay in sync.

## Tasks

- [ ] Create a cart service in `ui/src/app/services/`.
- [ ] Mark it `@Injectable({ providedIn: 'root' })`.
- [ ] Store items in the UI: product id, name, price, image, quantity, and stock.
- [ ] Add a method that adds a product and quantity.
- [ ] If the product is already in the cart, increase the quantity, still not above stock.
- [ ] Add a method that changes quantity. Keep it between 1 and stock.
- [ ] Add a method that removes an item.
- [ ] Add a method that clears the cart.
- [ ] Expose the item count for the header.
- [ ] Expose the order total.

Pages inject this service. They do not keep their own copy of the cart.
