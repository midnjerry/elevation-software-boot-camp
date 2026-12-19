# `/products/:id`

The shopper sees one product and can add it to the cart.

```text
+--------------------------------------------------------------------------------+
|  Store                                      Products              Cart (2)     |
+--------------------------------------------------------------------------------+
|                                                                                |
|  [ Back to products ]                                                          |
|                                                                                |
|  +---------------------------+   Canvas Tote                                   |
|  |                           |   $24.00                                        |
|  |      [ tote image ]       |                                                 |
|  |                           |   Heavy cotton tote for everyday use.           |
|  |                           |                                                 |
|  +---------------------------+   In stock: 18                                  |
|                                  Quantity [ 1 ]                                |
|                                  [ Add to cart ]                               |
|                                                                                |
+--------------------------------------------------------------------------------+
```

## What's expected

- Load the product named by `:id`.
- Show the image, name, price, description, and stock.
- Quantity starts at 1 and cannot go above stock.
- **Add to cart** adds that quantity and stays on the page, or goes to `/cart`. Either is fine if the cart count in the header updates.
- **Back to products** returns to `/products`.
- If stock is 0, hide Add to cart and say the product is out of stock.
- If `:id` does not match a product, say the product was not found and offer a way back to the catalog.

## Out of stock

```text
|  Canvas Tote                                                                   |
|  $24.00                                                                        |
|  Heavy cotton tote for everyday use.                                           |
|  Out of stock.                                                                 |
```

## Product not found

```text
+--------------------------------------------------------------------------------+
|  Product not found.                                                            |
|  [ Back to products ]                                                          |
+--------------------------------------------------------------------------------+
```
