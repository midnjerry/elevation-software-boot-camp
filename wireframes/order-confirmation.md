# `/orders/:id`

The shopper sees that the order was placed.

```text
+--------------------------------------------------------------------------------+
|  Store                                      Products              Cart (0)     |
+--------------------------------------------------------------------------------+
|                                                                                |
|  Thank you.                                                                    |
|  Order 1001 is placed.                                                         |
|                                                                                |
|  Canvas Tote        1    $24.00                                                |
|  Ceramic Mug        2    $32.00                                                |
|  Total                   $56.00                                                |
|                                                                                |
|  Shipping to                                                                   |
|  Alex Rivera                                                                   |
|  alex@example.com                                                              |
|  14 Market Street                                                              |
|                                                                                |
|  [ Continue shopping ]                                                         |
|                                                                                |
+--------------------------------------------------------------------------------+
```

## What's expected

- Load the order named by `:id`.
- Show the order number, items, total, and shipping details.
- The cart is empty after a successful checkout.
- **Continue shopping** opens `/products`.
- If `:id` does not match an order, say the order was not found and offer a way back to the catalog.

## Order not found

```text
+--------------------------------------------------------------------------------+
|  Order not found.                                                              |
|  [ Back to products ]                                                          |
+--------------------------------------------------------------------------------+
```
