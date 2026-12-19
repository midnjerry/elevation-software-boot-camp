# `/admin/products`

The admin starts here. The page lists every product and offers one clear next step: add a product.

## List

```text
+--------------------------------------------------------------------------------+
|  Store Admin                                                    Products       |
+--------------------------------------------------------------------------------+
|                                                                                |
|  Products                                                    [ Add product ]   |
|                                                                                |
|  Search [________________]                                                     |
|                                                                                |
|  +--------------------------------------------------------------------------+  |
|  | Image        Name              Price     Stock    Actions                |  |
|  |------------------------------------------------------------------------  |  |
|  | [ tote ]     Canvas Tote       $24.00    18       [Edit]  [Delete]       |  |
|  | [ lamp ]     Desk Lamp         $39.00     7       [Edit]  [Delete]       |  |
|  | [ books ]    Notebook Set      $12.00    42       [Edit]  [Delete]       |  |
|  | [ mug ]      Ceramic Mug       $16.00    25       [Edit]  [Delete]       |  |
|  | [ beanie ]   Wool Beanie       $22.00    14       [Edit]  [Delete]       |  |
|  | [ bottle ]   Water Bottle      $18.00    30       [Edit]  [Delete]       |  |
|  | [ mouse ]    Wireless Mouse    $29.00    11       [Edit]  [Delete]       |  |
|  | [ throw ]    Linen Throw       $48.00     9       [Edit]  [Delete]       |  |
|  | [ carafe ]   Pour-Over Carafe  $34.00     6       [Edit]  [Delete]       |  |
|  | [ pack ]     Everyday Backpack $64.00     8       [Edit]  [Delete]       |  |
|  +--------------------------------------------------------------------------+  |
|                                                                                |
+--------------------------------------------------------------------------------+
```

## What's expected

- Show all 10 seed products when the catalog is first loaded.
- Each row shows the product image, name, price, and stock.
- **Add product** opens `/admin/products/new`.
- **Edit** opens `/admin/products/:id` for that product.
- **Delete** opens the confirmation on this page.
- **Search** filters by product name as the admin types.

## Empty list

```text
+--------------------------------------------------------------------------------+
|  Products                                                    [ Add product ]   |
|                                                                                |
|  No products yet.                                                              |
|  Add the first product to start the catalog.                                   |
|                                                                                |
+--------------------------------------------------------------------------------+
```

## Search with no matches

```text
+--------------------------------------------------------------------------------+
|  Products                                                    [ Add product ]   |
|                                                                                |
|  Search [ xyz____________]                                                     |
|                                                                                |
|  No products match "xyz".                                                      |
|                                                                                |
+--------------------------------------------------------------------------------+
```

## Delete confirmation

Delete asks first. The product stays in the catalog until the admin confirms.

```text
+--------------------------------------------------------------------------------+
|  Products                                                    [ Add product ]   |
|                                                                                |
|  +------------------------------------------------------+                      |
|  |                                                      |                      |
|  |  Delete Canvas Tote?                                 |                      |
|  |                                                      |                      |
|  |  This removes the product from the catalog.          |                      |
|  |                                                      |                      |
|  |  [ Delete ]   [ Cancel ]                             |                      |
|  |                                                      |                      |
|  +------------------------------------------------------+                      |
|                                                                                |
+--------------------------------------------------------------------------------+
```

- **Delete** removes the product and leaves the admin on the list.
- **Cancel** closes the confirmation and leaves the product in place.
