# Architecture

The boot camp e-store has three parts: an Angular storefront, a Spring Boot API, and a database. Each developer runs the API and database on their own machine. Netlify publishes the UI for each branch.

The backend starts on in-memory H2 so the API can run before Postgres is installed. Postgres is the target database.

Today the UI has one real screen: `/api-check`. The shopper and admin pages in `wireframes/` are the exercise. Developers add those pages, the matching API, and the tables below.

## System

```mermaid
flowchart LR
  Browser[Browser]
  Netlify[Netlify UI]
  LocalUi[Local Angular UI]
  Api[Spring Boot API]
  H2[(H2 in memory)]
  Postgres[(Postgres)]

  Browser --> Netlify
  Browser --> LocalUi
  Netlify -->|HTTPS page calls localhost after Chrome Allow| Api
  LocalUi -->|http://localhost:8080| Api
  Api --> H2
  Api -.->|later| Postgres
```

## Angular

Pages own routing, HTTP, and page state. Shared pieces live in `components/`. API calls live in services. A guest cart stays in the UI until checkout places an order. After login, the cart is saved on the API.

```mermaid
flowchart TB
  Router[Angular router]

  ApiCheck[api-check page]
  BackendApi[BackendApi]

  Products[products page]
  ProductDetail[product-detail page]
  Cart[cart page]
  Checkout[checkout page]
  OrderConfirm[order-confirmation page]
  AdminProducts[admin-products page]
  AdminNew[admin-product-new page]
  AdminEdit[admin-product-edit page]
  CartState[Cart]
  ProductApi[Product API service]
  OrderApi[Order API service]
  Api[Spring Boot API]

  Router -->|/api-check| ApiCheck
  ApiCheck --> BackendApi
  BackendApi -->|GET /api/test| Api

  Router -.->|/products| Products
  Router -.->|/products/:id| ProductDetail
  Router -.->|/cart| Cart
  Router -.->|/checkout| Checkout
  Router -.->|/orders/:id| OrderConfirm
  Router -.->|/admin/products| AdminProducts
  Router -.->|/admin/products/new| AdminNew
  Router -.->|/admin/products/:id| AdminEdit

  Products -.-> ProductApi
  ProductDetail -.-> ProductApi
  ProductDetail -.-> CartState
  Cart -.-> CartState
  Checkout -.-> CartState
  Checkout -.-> OrderApi
  OrderConfirm -.-> OrderApi
  AdminProducts -.-> ProductApi
  AdminNew -.-> ProductApi
  AdminEdit -.-> ProductApi
  ProductApi -.-> Api
  OrderApi -.-> Api
```

Solid lines are in place. Dashed lines are the exercise.

| Route | Page | Job |
| --- | --- | --- |
| `/api-check` | api-check | Confirm the UI can reach the API. |
| `/products` | products | Browse the catalog. |
| `/products/:id` | product-detail | See one product and add it to the cart. |
| `/cart` | cart | Review items, quantities, and the total. |
| `/checkout` | checkout | Enter name, email, and address, then place the order. |
| `/orders/:id` | order-confirmation | Confirm the order. |
| `/admin/products` | admin-products | List, search, and delete products. |
| `/admin/products/new` | admin-product-new | Add a product. |
| `/admin/products/:id` | admin-product-edit | Edit a product. |
| `/login` | login | Sign in. Extra credit. |
| `/account` | account | Show the signed-in user. Extra credit. |
| `/admin` | admin | Admin panel. Extra credit. |

## Backend

`SampleController` and CORS for GET are in place. Product and order controllers, services, and repositories are part of the exercise. Controllers call services. Services call Spring Data JPA. Admin writes and checkout need POST, PUT, and DELETE as well as GET.

```mermaid
flowchart TB
  Ui[Angular UI]
  Cors[WebConfig CORS]
  Sample[SampleController]
  ProductController[ProductController]
  OrderController[OrderController]
  ProductService[ProductService]
  OrderService[OrderService]
  Jpa[Spring Data JPA]
  H2[(H2 in memory)]
  Postgres[(Postgres)]

  Ui -->|GET /api/test| Cors
  Ui -.->|products and orders| Cors
  Cors --> Sample
  Cors -.-> ProductController
  Cors -.-> OrderController
  ProductController -.-> ProductService
  OrderController -.-> OrderService
  ProductService -.-> Jpa
  OrderService -.-> Jpa
  Jpa --> H2
  Jpa -.->|later| Postgres
```

| Action | API |
| --- | --- |
| API check | `GET /api/test` |
| Catalog and product detail | Read products |
| Admin list, add, edit, delete | Create, update, and delete products |
| Place order | Create an order from the cart and shipping details |
| Order confirmation | Read one order |

Seed the catalog from `products.json`. Product images are served from the UI at `products/`.

## Postgres

Postgres is not wired yet. H2 can hold the same tables while the exercise is built.

```mermaid
erDiagram
  PRODUCT {
    bigint id PK
    string name
    string description
    decimal price
    int stock
    string image_url
  }

  STORE_ORDER {
    bigint id PK
    string customer_name
    string email
    string address
    decimal total
  }

  ORDER_ITEM {
    bigint id PK
    bigint order_id FK
    bigint product_id FK
    int quantity
    decimal price
  }

  APP_USER {
    bigint id PK
    string email
    string password_hash
    string role
  }

  CART {
    bigint id PK
    bigint user_id FK
  }

  CART_ITEM {
    bigint id PK
    bigint cart_id FK
    bigint product_id FK
    int quantity
  }

  STORE_ORDER ||--|{ ORDER_ITEM : contains
  PRODUCT ||--o{ ORDER_ITEM : ordered
  APP_USER ||--o| CART : saves
  CART ||--o{ CART_ITEM : contains
  PRODUCT ||--o{ CART_ITEM : added
```

`PRODUCT` matches `products.json`. An order stores the shopper name, email, address, and total. Each order item stores the product, quantity, and price at checkout. A guest cart lives in the Angular UI. After login, `CART` and `CART_ITEM` store that user's cart. `APP_USER`, `CART`, and `CART_ITEM` are extra credit, with authentication.

## Request path

The implemented check is `/api-check`.

```mermaid
sequenceDiagram
  participant Browser
  participant Ui as Angular UI
  participant Api as Spring Boot API

  Browser->>Ui: Open /api-check
  Ui->>Api: GET /api/test
  Api-->>Ui: hello world
  Ui-->>Browser: Show hello world
```

The shopper flow to build:

```mermaid
sequenceDiagram
  participant Browser
  participant Ui as Angular UI
  participant Api as Spring Boot API
  participant Service as Service
  participant Jpa as Spring Data JPA
  participant Db as Database

  Browser->>Ui: Open /products
  Ui->>Api: Read products
  Api->>Service: Load catalog
  Service->>Jpa: Read products
  Jpa->>Db: Query
  Db-->>Jpa: Rows
  Jpa-->>Service: Products
  Service-->>Api: Product list
  Api-->>Ui: Product list
  Ui-->>Browser: Show catalog
  Browser->>Ui: Add to cart
  Ui->>Ui: Keep guest cart in the UI
  Browser->>Ui: Place order on /checkout
  Ui->>Api: Create order
  Api->>Service: Place order
  Service->>Jpa: Save order and items
  Jpa->>Db: Write
  Db-->>Jpa: Saved
  Jpa-->>Service: Order
  Service-->>Api: Order id
  Api-->>Ui: Order id
  Ui-->>Browser: Open /orders/:id
```

The admin flow to build:

```mermaid
sequenceDiagram
  participant Browser
  participant Ui as Angular UI
  participant Api as Spring Boot API
  participant Service as Service
  participant Jpa as Spring Data JPA
  participant Db as Database

  Browser->>Ui: Open /admin/products
  Ui->>Api: Read products
  Api->>Service: Load catalog
  Service->>Jpa: Read products
  Jpa->>Db: Query
  Db-->>Jpa: Rows
  Jpa-->>Service: Products
  Service-->>Api: Product list
  Api-->>Ui: Product list
  Ui-->>Browser: Show list
  Browser->>Ui: Save add or edit
  Ui->>Api: Create or update product
  Api->>Service: Save product
  Service->>Jpa: Write product
  Jpa->>Db: Write
  Db-->>Jpa: Saved
  Jpa-->>Service: Product
  Service-->>Api: Saved product
  Api-->>Ui: Saved product
  Ui-->>Browser: Return to /admin/products
```
