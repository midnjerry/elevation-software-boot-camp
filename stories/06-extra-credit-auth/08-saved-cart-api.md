# Saved cart API

A guest cart stays in the UI. After login, that user's cart is stored in the database and saved again whenever it changes.

Use the same layers as orders: entity, repository, service, controller.

## Entity and repository

- [ ] Create `Cart` with id and user. One user has one cart.
- [ ] Create `CartItem` with id, cart, product, and quantity.
- [ ] Create `CartRepository` and `CartItemRepository`, or cascade items from `Cart`.
- [ ] Keep cart rules out of the repository.

## Service

- [ ] Create `CartService`.
- [ ] Inject the cart repository, cart item repository if you have one, and `ProductRepository`.
- [ ] Add a method that returns the signed-in user's cart. Create an empty cart if that user has none.
- [ ] Add a method that replaces the signed-in user's cart with the items the UI sends.
- [ ] Reject a quantity below 1 or above current stock.
- [ ] Add a method that clears the signed-in user's cart after a successful order.
- [ ] On login, merge the guest cart into the saved cart. If both have the same product, add the quantities, then cap at stock.

## Controller

- [ ] Create `CartController`.
- [ ] Inject `CartService`. Do not inject the repositories.
- [ ] Add `GET /api/cart` for the signed-in user.
- [ ] Add `PUT /api/cart` to save the current items.
- [ ] Return 401 when the token is missing or invalid.
- [ ] Return 400 when a quantity is invalid.

## Check

- [ ] `GET /api/cart` without a token returns 401.
- [ ] `PUT /api/cart` with a token saves the items.
- [ ] `GET /api/cart` with the same token returns those items.
- [ ] A second user does not see the first user's cart.
