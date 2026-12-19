# Saved cart API

You are working on the piece with the thicker border. Blue is UI, green is backend, amber is database, and purple is a third-party tool such as the browser or Bruno.

```mermaid
flowchart LR
  Ui["Angular UI"]:::ui
  Controller["CartController"]:::backend
  Service["CartService"]:::backend
  Repo["CartRepository"]:::backend
  Entity["Cart and CartItem"]:::backend
  Db[("Database")]:::database
  Ui --> Controller --> Service --> Repo --> Entity --> Db
  classDef ui fill:#bfdbfe,stroke:#1d4ed8,color:#1e3a8a
  classDef backend fill:#bbf7d0,stroke:#15803d,color:#14532d
  classDef database fill:#fde68a,stroke:#b45309,color:#78350f
  classDef third fill:#e9d5ff,stroke:#7e22ce,color:#581c87
  classDef current stroke-width:4px
  class Controller current
  class Service current
  class Repo current
  class Entity current
```

A guest cart stays in the UI. After login, that user's cart is stored in the database and saved again whenever it changes.

Use the same layers as orders: entity, repository, service, controller.

## Entity and repository

- [ ] Create `Cart` with id and user. One user has one cart.
- [ ] Create `CartItem` with id, cart, product, and quantity.
- [ ] Create `CartRepository` and `CartItemRepository`, or cascade items from `Cart`.
- [ ] Keep cart rules out of the repository.

## Service

- [ ] Create `CartService`.
- [ ] Inject the cart repository, cart item repository if you have one, and `ProductRepository`.
- [ ] Add a method that returns the signed-in user's cart. Create an empty cart if that user has none.
- [ ] Add a method that replaces the signed-in user's cart with the items the UI sends.
- [ ] Create `InvalidCartException`.
- [ ] Reject a quantity below 1 or above current stock. Throw `InvalidCartException`.
- [ ] Add a method that clears the signed-in user's cart after a successful order.
- [ ] On login, merge the guest cart into the saved cart. If both have the same product, add the quantities, then cap at stock.

## Controller

`GET /api/cart` reads the signed-in user's cart. It is safe and idempotent.

`PUT /api/cart` replaces that user's saved cart with the items in the body. `PUT` is idempotent: sending the same items twice leaves the same cart.

| Request | Success | Failure |
| --- | --- | --- |
| `GET /api/cart` | `200` and the cart JSON, including items | `401` when the token is missing or invalid |
| `PUT /api/cart` | `200` and the saved cart JSON | `401` when the token is missing or invalid. `400` when a quantity is invalid. |

- [ ] Create `CartController`.
- [ ] Inject `CartService`. Do not inject the repositories.
- [ ] Add `GET /api/cart` for the signed-in user. Return status `200` and the cart.
- [ ] Add `PUT /api/cart` to save the current items. Return status `200` and the saved cart.
- [ ] Return `401` when the token is missing or invalid.
- [ ] Catch `InvalidCartException` and return `400`.

Catch the cart exception in `CartController`. Do not add a global handler class. An uncaught exception becomes `500`.

## Check

- [ ] `GET /api/cart` without a token returns status `401`.
- [ ] `PUT /api/cart` with a token returns status `200` and saves the items.
- [ ] `PUT /api/cart` with a quantity above stock returns status `400`. If you see `500`, the controller did not catch `InvalidCartException`.
- [ ] Send that same `PUT` body a second time. The cart stays the same, and the status is still `200`.
- [ ] `GET /api/cart` with the same token returns status `200` and those items.
- [ ] A second user does not see the first user's cart.
