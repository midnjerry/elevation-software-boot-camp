# Wireframes

Low-fidelity sketches for the boot camp e-store. These drawings show layout, fields, and flow. They are not the finished UI.

The catalog starts with the 10 products in `products.json`. Images live in `products/` and `ui/public/products/`.

## Shopper pages

| Route | File | Purpose |
| --- | --- | --- |
| `/products` | [products.md](products.md) | Browse the catalog. |
| `/products/:id` | [product-detail.md](product-detail.md) | See one product and add it to the cart. |
| `/cart` | [cart.md](cart.md) | Review items, quantities, and the total. |
| `/checkout` | [checkout.md](checkout.md) | Enter shipping details and place the order. |
| `/orders/:id` | [order-confirmation.md](order-confirmation.md) | Confirm the order. |

## Admin pages

| Route | File | Purpose |
| --- | --- | --- |
| `/admin/products` | [admin-products.md](admin-products.md) | List, search, and delete products. |
| `/admin/products/new` | [admin-product-new.md](admin-product-new.md) | Add a product. |
| `/admin/products/:id` | [admin-product-edit.md](admin-product-edit.md) | Edit a product. |

Delete is a confirmation on the admin list page. It is not its own route.

## Extra credit pages

These pages go with authentication. They are optional.

| Route | File | Purpose |
| --- | --- | --- |
| `/login` | [login.md](login.md) | Sign in. |
| `/account` | [account.md](account.md) | See the signed-in user. An admin also gets a way into the admin panel. |
| `/admin` | [admin.md](admin.md) | Admin home, with a link to manage products. |

## Extra extra credit

Mobile layout is optional. See [mobile.md](mobile.md). The desktop drawings stay the main sketches. On a phone, the same pages stack into one column.

## Shopper flow

```text
/products
  |-- Open a product ----> /products/:id ---- Add to cart ----> /cart
                                                              |
                                                              v
                                                         /checkout
                                                              |
                                                              v
                                                        /orders/:id
```

## Admin flow

```text
/admin/products
  |-- Add product --------> /admin/products/new ---- Save ----> /admin/products
  |-- Edit ---------------> /admin/products/:id ---- Save ----> /admin/products
  |-- Delete -------------> Confirm on the list --------------> /admin/products
```

## Extra credit flow

```text
/login ---- Sign in ----> /account
                            |-- Admin panel ----> /admin ---- Manage products ----> /admin/products
                            |-- Log out --------> /products
```

## What is expected

The shopper can find a product, add it to a cart, and place an order. The admin can keep the catalog accurate. Each page does one job.

Shopper:

- `/products` shows every product: image, name, and price.
- `/products/:id` shows the full product and an Add to cart button.
- `/cart` shows quantities, line totals, and the order total.
- `/checkout` collects name, email, and address, then places the order.
- `/orders/:id` shows the order number and what was bought.

Admin:

- The list shows every product: image, name, price, stock, Edit, and Delete.
- Search filters the list by product name.
- Add starts with an empty form. Edit starts with that product's current values.
- Save writes the product and returns to the list.
- Cancel returns to the list and changes nothing.
- Delete asks first. The product stays until the admin confirms.

Extra credit:

- `/login` signs the user in.
- `/account` shows the signed-in email and role.
- An admin sees **Admin panel** on `/account`.
- `/admin` is the admin home. **Manage products** opens the product list.
- After login, the cart is saved automatically and restored the next time that user signs in.

## Product fields

| Field | Expected |
| --- | --- |
| Name | Required. |
| Description | Short text. |
| Price | Required. Zero or more. Dollars and cents. |
| Stock | Required. Whole number, zero or more. |
| Image | Path or URL. Catalog, detail, cart, and admin pages show the image when one is set. |

Admin Save stays blocked until name, price, and stock are valid. Show the problem next to the field.
