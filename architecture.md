# Architecture

The boot camp e-store has three parts: an Angular storefront, a Spring Boot API, and a database. Each developer runs the API and database on their own machine. Netlify publishes the UI for each branch.

The backend starts on in-memory H2 so the API can run before Postgres is installed. Postgres is the target database.

## Colors

Every diagram uses the same four colors:

| Color | Layer | Examples |
| --- | --- | --- |
| Blue | UI | Angular pages, router, shared components, UI services |
| Green | Backend | Controllers, services, repositories, entities, CORS, security, Actuator |
| Amber | Database | H2 and Postgres |
| Purple | Third party | Browser, Bruno, Prometheus, Grafana |

On a task map, the piece you are working on also has a thicker border.

Today the UI has one real screen: `/api-check`. The shopper and admin pages in `wireframes/` are the exercise. Developers add those pages, the matching API, and the tables below.

## System

A request moves through four pieces:

```mermaid
flowchart LR
  Browser[Browser]:::third
  Ui[UI]:::ui
  Backend[Backend]:::backend
  Database[(Database)]:::database

  Browser --> Ui --> Backend --> Database
  classDef ui fill:#bfdbfe,stroke:#1d4ed8,color:#1e3a8a
  classDef backend fill:#bbf7d0,stroke:#15803d,color:#14532d
  classDef database fill:#fde68a,stroke:#b45309,color:#78350f
  classDef third fill:#e9d5ff,stroke:#7e22ce,color:#581c87
  classDef current stroke-width:4px
```

This boot camp uses this stack:

```mermaid
flowchart LR
  Browser[Browser]:::third
  Netlify[Netlify UI]:::ui
  LocalUi[Local Angular UI]:::ui
  Api[SpringBoot Backend]:::backend
  H2[(H2 in memory)]:::database
  Postgres[(Postgres)]:::database

  Browser --> Netlify
  Browser --> LocalUi
  Netlify -->|HTTPS page calls localhost after Chrome Allow| Api
  LocalUi -->|http://localhost:8080| Api
  Api --> H2
  Api -.->|later| Postgres
  Api -.->|monitoring| Metrics["/actuator/prometheus"]:::backend
  Metrics -.-> Prometheus[Prometheus]:::third
  Prometheus -.-> Grafana[Grafana]:::third
  classDef ui fill:#bfdbfe,stroke:#1d4ed8,color:#1e3a8a
  classDef backend fill:#bbf7d0,stroke:#15803d,color:#14532d
  classDef database fill:#fde68a,stroke:#b45309,color:#78350f
  classDef third fill:#e9d5ff,stroke:#7e22ce,color:#581c87
  classDef current stroke-width:4px
```

The UI can run locally or on Netlify. Both call the backend at `http://localhost:8080`. The backend starts on H2 and later uses Postgres. Dashed lines are later work or the monitoring path.

## Angular

Pages own routing, HTTP, and page state. Shared pieces live in `components/`. API calls live in services. A guest cart stays in the UI until checkout places an order. After login, the cart is saved on the API.

```mermaid
flowchart TB
  Router[Angular router]:::ui

  ApiCheck[api-check page]:::ui
  BackendApi[BackendApi]:::ui

  Products[products page]:::ui
  ProductDetail[product-detail page]:::ui
  Cart[cart page]:::ui
  Checkout[checkout page]:::ui
  OrderConfirm[order-confirmation page]:::ui
  AdminProducts[admin-products page]:::ui
  AdminNew[admin-product-new page]:::ui
  AdminEdit[admin-product-edit page]:::ui
  Login[login page]:::ui
  Account[account page]:::ui
  AdminHome[admin panel page]:::ui
  CartState[Cart]:::ui
  ProductApi[Product API service]:::ui
  OrderApi[Order API service]:::ui
  AuthApi[Auth API service]:::ui
  CartApi[Cart API service]:::ui
  Api[SpringBoot Backend]:::backend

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
  Router -.->|/login| Login
  Router -.->|/account| Account
  Router -.->|/admin| AdminHome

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
  Login -.-> AuthApi
  Account -.-> AuthApi
  Cart -.-> CartApi
  ProductApi -.-> Api
  OrderApi -.-> Api
  AuthApi -.-> Api
  CartApi -.-> Api
  classDef ui fill:#bfdbfe,stroke:#1d4ed8,color:#1e3a8a
  classDef backend fill:#bbf7d0,stroke:#15803d,color:#14532d
  classDef database fill:#fde68a,stroke:#b45309,color:#78350f
  classDef third fill:#e9d5ff,stroke:#7e22ce,color:#581c87
  classDef current stroke-width:4px
```

Solid lines are in place. Dashed lines are the exercise.

The maintenance story is last. Prometheus scrapes `/actuator/prometheus`. Grafana charts uptime, request rate, `5xx` failures, `4xx` counts, p50, p90, and API p95. Notifications follow TEA Attachment K: Severity 1 when the API is down, and Severity 2 when API p95 is 2 seconds or slower. The Angular UI does not call Actuator.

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
  Ui[Angular UI]:::ui
  Cors[WebConfig CORS]:::backend
  Sample[SampleController]:::backend
  ProductController[ProductController]:::backend
  OrderController[OrderController]:::backend
  AuthController[AuthController]:::backend
  CartController[CartController]:::backend
  ProductService[ProductService]:::backend
  OrderService[OrderService]:::backend
  AuthService[AuthService]:::backend
  CartService[CartService]:::backend
  Jpa[Spring Data JPA]:::backend
  H2[(H2 in memory)]:::database
  Postgres[(Postgres)]:::database

  Ui -->|GET /api/test| Cors
  Ui -.->|products and orders| Cors
  Cors --> Sample
  Cors -.-> ProductController
  Cors -.-> OrderController
  Cors -.-> AuthController
  Cors -.-> CartController
  ProductController -.-> ProductService
  OrderController -.-> OrderService
  AuthController -.-> AuthService
  CartController -.-> CartService
  ProductService -.-> Jpa
  OrderService -.-> Jpa
  AuthService -.-> Jpa
  CartService -.-> Jpa
  Jpa --> H2
  Jpa -.->|later| Postgres
  classDef ui fill:#bfdbfe,stroke:#1d4ed8,color:#1e3a8a
  classDef backend fill:#bbf7d0,stroke:#15803d,color:#14532d
  classDef database fill:#fde68a,stroke:#b45309,color:#78350f
  classDef third fill:#e9d5ff,stroke:#7e22ce,color:#581c87
  classDef current stroke-width:4px
```

| Action | API | Success | Failure |
| --- | --- | --- | --- |
| API check | `GET /api/test` | `200` and `hello world` | |
| Catalog | `GET /api/products` | `200` and a JSON array | |
| Product detail | `GET /api/products/{id}` | `200` and one product | `404` |
| Add product | `POST /api/products` | `201` and the saved product | `400` |
| Edit product | `PUT /api/products/{id}` | `200` and the saved product | `400`, `404` |
| Delete product | `DELETE /api/products/{id}` | `204`, including a second delete | `400` if an order still uses it |
| Place order | `POST /api/orders` | `201` and the saved order | `400` |
| Order confirmation | `GET /api/orders/{id}` | `200` and the order | `404` |
| Login | `POST /api/login` | `200` and a token | `401` |
| Current user | `GET /api/me` | `200` and email and role | `401` |
| Saved cart | `GET /api/cart`, `PUT /api/cart` | `200` and the cart | `401`, `400` |

Login, current user, and the saved cart are extra credit. CORS starts as `GET` only. Writes need `POST`, `PUT`, `DELETE`, and the `Content-Type` header. Auth also needs the `Authorization` header.

Seed the catalog from `products.json` at the repo root. The seeder saves those rows in the database. Product images are served from the UI at `products/`.

## Postgres

Postgres is not wired yet. H2 can hold the same tables while the exercise is built. The Postgres story uses local login `postgres` / `postgres` and database `bootcamp`. pgAdmin is the client for looking at those tables.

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

  classDef database fill:#fde68a,stroke:#b45309,color:#78350f
  class PRODUCT,STORE_ORDER,ORDER_ITEM,APP_USER,CART,CART_ITEM database
```

`PRODUCT` matches `products.json`. An order stores the shopper name, email, address, and total. Each order item stores the product, quantity, and price at checkout. A guest cart lives in the Angular UI. After login, `CART` and `CART_ITEM` store that user's cart. `APP_USER`, `CART`, and `CART_ITEM` are extra credit, with authentication.

## Request path

The implemented check is `/api-check`.

```mermaid
sequenceDiagram
  box rgb(233, 213, 255) Third party
    participant Browser
  end
  box rgb(191, 219, 254) UI
    participant Ui as Angular UI
  end
  box rgb(187, 247, 208) Backend
    participant Api as Controllers
  end

  Browser->>Ui: Open /api-check
  Ui->>Api: GET /api/test
  Api-->>Ui: hello world
  Ui-->>Browser: Show hello world
```

The shopper flow to build:

```mermaid
sequenceDiagram
  box rgb(233, 213, 255) Third party
    participant Browser
  end
  box rgb(191, 219, 254) UI
    participant Ui as Angular UI
  end
  box rgb(187, 247, 208) Backend
    participant Api as Controllers
    participant Service
    participant Jpa as Spring Data JPA
  end
  box rgb(253, 230, 138) Database
    participant Db as Database
  end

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
  box rgb(233, 213, 255) Third party
    participant Browser
  end
  box rgb(191, 219, 254) UI
    participant Ui as Angular UI
  end
  box rgb(187, 247, 208) Backend
    participant Api as Controllers
    participant Service
    participant Jpa as Spring Data JPA
  end
  box rgb(253, 230, 138) Database
    participant Db as Database
  end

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
