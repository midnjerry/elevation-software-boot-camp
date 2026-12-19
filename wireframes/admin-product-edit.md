# `/admin/products/:id`

Edit starts with that product's current values.

```text
+--------------------------------------------------------------------------------+
|  Store Admin                                                    Products       |
+--------------------------------------------------------------------------------+
|                                                                                |
|  Edit product                                                                  |
|                                                                                |
|  Name                                                                          |
|  [ Canvas Tote____________________]                                            |
|                                                                                |
|  Description                                                                   |
|  [ Heavy cotton tote for everyday ]                                            |
|  [ use.___________________________]                                            |
|                                                                                |
|  Price                         Stock                                           |
|  [ 24.00____]                  [ 18______]                                     |
|                                                                                |
|  Image                                                                         |
|  [ products/canvas-tote.jpg_______]                                            |
|  [ tote image preview ]                                                        |
|                                                                                |
|  [ Save ]   [ Cancel ]                                                         |
|                                                                                |
+--------------------------------------------------------------------------------+
```

## What's expected

- Load the product named by `:id`.
- Fill every field with the current values.
- Show the current image under the image field.
- **Save** updates the product and returns to `/admin/products`.
- **Cancel** returns to `/admin/products` and leaves the product unchanged.
- If `:id` does not match a product, say the product was not found and offer a way back to the list.

## Product not found

```text
+--------------------------------------------------------------------------------+
|  Edit product                                                                  |
|                                                                                |
|  Product not found.                                                            |
|  [ Back to products ]                                                          |
|                                                                                |
+--------------------------------------------------------------------------------+
```

## Validation

Use the same rules as the add page. Save stays blocked until name, price, and stock are valid. Show the problem next to the field.
