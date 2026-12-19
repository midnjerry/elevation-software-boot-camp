# `/cart`

The shopper reviews the cart before checkout.

```text
+--------------------------------------------------------------------------------+
|  Store                                      Products              Cart (2)     |
+--------------------------------------------------------------------------------+
|                                                                                |
|  Cart                                                                          |
|                                                                                |
|  +--------------------------------------------------------------------------+  |
|  | Image        Name           Price     Qty     Total      Actions         |  |
|  |------------------------------------------------------------------------  |  |
|  | [ tote ]     Canvas Tote    $24.00    [ 1 ]   $24.00     [Remove]        |  |
|  | [ mug ]      Ceramic Mug    $16.00    [ 2 ]   $32.00     [Remove]        |  |
|  +--------------------------------------------------------------------------+  |
|                                                                                |
|                                                    Total: $56.00               |
|                                                    [ Checkout ]                |
|                                                                                |
+--------------------------------------------------------------------------------+
```

## What's expected

- Show every item in the cart: image, name, price, quantity, and line total.
- Changing quantity updates the line total and the order total.
- Quantity cannot go below 1 or above stock.
- **Remove** takes the item out of the cart.
- **Checkout** opens `/checkout`.
- **Products** in the header returns to `/products`.
- A guest cart stays in the UI.
- After login, cart changes save automatically. Signing in again restores that user's cart.

## Empty cart

```text
+--------------------------------------------------------------------------------+
|  Cart                                                                          |
|                                                                                |
|  Your cart is empty.                                                           |
|  [ Browse products ]                                                           |
|                                                                                |
+--------------------------------------------------------------------------------+
```

Checkout stays unavailable while the cart is empty.
