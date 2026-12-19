# `/admin`

The admin panel is the admin home. This page is extra credit, with authentication.

```text
+--------------------------------------------------------------------------------+
|  Store Admin                                         Account                   |
+--------------------------------------------------------------------------------+
|                                                                                |
|  Admin panel                                                                   |
|                                                                                |
|  Catalog                                                                       |
|  Keep product names, prices, stock, and images accurate.                       |
|  [ Manage products ]                                                           |
|                                                                                |
+--------------------------------------------------------------------------------+
```

## What's expected

- Only an admin can open this page.
- A signed-out visitor goes to `/login`.
- A signed-in shopper sees that the admin panel is not available and can go back to `/account`.
- **Manage products** opens `/admin/products`.
- **Account** in the header opens `/account`.

## Not allowed

```text
+--------------------------------------------------------------------------------+
|  Admin panel is only for admins.                                               |
|  [ Back to account ]                                                           |
+--------------------------------------------------------------------------------+
```
