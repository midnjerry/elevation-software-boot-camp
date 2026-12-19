# Story: Cart and checkout

Build the cart, checkout, and order confirmation. Match `wireframes/cart.md`, `wireframes/checkout.md`, and `wireframes/order-confirmation.md`.

The cart stays in the Angular UI until checkout places an order. Do not create a cart table in this story. Saved carts belong to the extra-credit authentication story.

Do the backend order layers first, then the UI.

Cart, checkout, and confirmation are page components. The cart service holds the items. The order API service returns Observables for place-order and load-order. The router moves the shopper from cart to checkout to `/orders/:id`.

## Tasks

1. [CORS for writes](01-cors.md)
2. [Order entities](02-entities.md)
3. [Order repositories](03-repositories.md)
4. [Order service](04-service.md)
5. [Order controller](05-controller.md)
6. [Check the order API](06-check-the-order-api.md)
7. [Cart service](07-cart-service.md)
8. [Add to cart](08-add-to-cart.md)
9. [Order API service](09-order-api-service.md)
10. [Cart page](10-cart-page.md)
11. [Checkout page](11-checkout-page.md)
12. [Order confirmation page](12-order-confirmation-page.md)

## Done when

- Order controller, service, and repositories are separate classes.
- A shopper can add products, change the cart, and place an order.
- `/orders/:id` shows that order after checkout.
- The cart is empty after a successful checkout.
- Stock on the product detail page drops by the quantity ordered.
