# `/checkout`

The shopper enters shipping details and places the order.

```text
+--------------------------------------------------------------------------------+
|  Store                                      Products              Cart (2)     |
+--------------------------------------------------------------------------------+
|                                                                                |
|  Checkout                                                                      |
|                                                                                |
|  Name                                                                          |
|  [________________________________]                                            |
|                                                                                |
|  Email                                                                         |
|  [________________________________]                                            |
|                                                                                |
|  Address                                                                       |
|  [________________________________]                                            |
|  [________________________________]                                            |
|                                                                                |
|  Order                                                                         |
|  Canvas Tote        1    $24.00                                                |
|  Ceramic Mug        2    $32.00                                                |
|  Total                   $56.00                                                |
|                                                                                |
|  [ Place order ]   [ Back to cart ]                                            |
|                                                                                |
+--------------------------------------------------------------------------------+
```

## What's expected

- Show the cart items and total beside the form.
- Name, email, and address are required.
- **Place order** saves the order, clears the cart, and opens `/orders/:id`.
- **Back to cart** returns to `/cart` and places nothing.
- If the cart is empty, send the shopper back to `/cart`.

## Validation

Place order stays blocked until the required fields are valid. Show the problem next to the field.

```text
|  Email                                                                         |
|  [________________________________]                                            |
|  Email is required.                                                            |
```
