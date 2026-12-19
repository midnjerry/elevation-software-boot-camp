# `/products`

The shopper starts here. The page shows the catalog and one clear next step: open a product.

```text
+--------------------------------------------------------------------------------+
|  Store                                      Products              Cart (2)     |
+--------------------------------------------------------------------------------+
|                                                                                |
|  Products                                                                      |
|                                                                                |
|  +------------------+  +------------------+  +------------------+              |
|  | [ tote image ]   |  | [ lamp image ]   |  | [ books image ]  |              |
|  | Canvas Tote      |  | Desk Lamp        |  | Notebook Set     |              |
|  | $24.00           |  | $39.00           |  | $12.00           |              |
|  +------------------+  +------------------+  +------------------+              |
|                                                                                |
|  +------------------+  +------------------+  +------------------+              |
|  | [ mug image ]    |  | [ beanie image ] |  | [ bottle image ] |              |
|  | Ceramic Mug      |  | Wool Beanie      |  | Water Bottle     |              |
|  | $16.00           |  | $22.00           |  | $18.00           |              |
|  +------------------+  +------------------+  +------------------+              |
|                                                                                |
|  +------------------+  +------------------+  +------------------+              |
|  | [ mouse image ]  |  | [ throw image ]  |  | [ carafe image ] |              |
|  | Wireless Mouse   |  | Linen Throw      |  | Pour-Over Carafe |              |
|  | $29.00           |  | $48.00           |  | $34.00           |              |
|  +------------------+  +------------------+  +------------------+              |
|                                                                                |
|  +------------------+                                                          |
|  | [ pack image ]   |                                                          |
|  | Everyday Backpack|                                                          |
|  | $64.00           |                                                          |
|  +------------------+                                                          |
|                                                                                |
+--------------------------------------------------------------------------------+
```

## What's expected

- Show all 10 seed products when the catalog is first loaded.
- Each card shows the product image, name, and price.
- Opening a card goes to `/products/:id`.
- **Cart** in the header goes to `/cart` and shows the current item count.
- A product with stock 0 stays visible and is marked out of stock.

## Empty catalog

```text
+--------------------------------------------------------------------------------+
|  Store                                      Products              Cart (0)     |
+--------------------------------------------------------------------------------+
|                                                                                |
|  Products                                                                      |
|                                                                                |
|  No products are available yet.                                                |
|                                                                                |
+--------------------------------------------------------------------------------+
```
