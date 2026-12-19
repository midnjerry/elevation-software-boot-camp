# Stories

These are the stories for the boot camp e-store. Do them on your own branch. Each story is a folder. Each task in that folder is a markdown file.

The wireframes in `wireframes/` show each page. `architecture.md` shows how the UI, API, and database fit together.

Leave `app.html` as the starter page at `/`. Keep `/api-check` working.

H2 is enough until the Postgres story. The Netlify UI still calls `http://localhost:8080` on your machine.

A guest cart stays in the UI. If you do the authentication story, login saves that user's cart automatically.

## Diagram colors

Task maps use the same colors as `architecture.md`:

- Blue is the UI.
- Green is the backend.
- Amber is the database.
- Purple is a third-party tool, such as the browser, Bruno, Prometheus, or Grafana.

The piece for the current task has a thicker border.

## How the backend is layered

A request should move through these layers, in this order:

```text
Angular UI
  -> Controller
    -> Service
      -> Repository
        -> Database
```

| Layer | Job | Does not do |
| --- | --- | --- |
| Controller | Read the HTTP request, call one service method, return the HTTP response. | Talk to the database. Hold business rules. |
| Service | Apply the rules: validation, stock checks, totals, not-found cases. When a rule fails, throw a custom exception. | Know about HTTP paths or status codes. Catch the exception in the controller, not in the service. |
| Repository | Load and save rows with Spring Data JPA. | Decide whether a product is valid or whether an order can be placed. |
| Entity | Map one table row to a Java object. | Call other layers. |

`SampleController` is the small example already in the project. It returns `hello world` and does not need a service or repository. Product, order, and user work does.

Backend classes live in one package per layer under `net.elevationsoftware.bootcamp.backend`:

| Package | Holds |
| --- | --- |
| `controller` | `ProductController`, `OrderController`, `SampleController` |
| `service` | `ProductService`, `OrderService` |
| `repository` | `ProductRepository`, `OrderRepository`, `OrderItemRepository` |
| `entity` | `Product`, `StoreOrder`, `OrderItem` |
| `dto` | Request and response bodies, such as `ProductRequest` and `OrderResponse` |
| `exception` | Custom exceptions, such as `ProductNotFoundException` |
| `security`, `config`, `seed` | Login checks, CORS, and seed data |

`Application` stays in `net.elevationsoftware.bootcamp.backend` itself, so Spring finds every package under it. Tests use the same package as the class they test.

Use `StoreOrder` for the order entity. `Order` is a reserved word in SQL.

## Custom exceptions

When a service cannot do the work, it throws a custom exception. A custom exception is a small Java class whose name says what went wrong, such as `ProductNotFoundException` or `InvalidOrderException`.

The service throws that exception. It does not choose `400` or `404`. Those numbers are HTTP, and HTTP belongs in the controller.

The controller calls the service inside `try`. If the custom exception is thrown, the controller catches it and returns the status for that endpoint.

If nobody catches the exception, Spring Boot treats it as a crash and returns `500`. The Angular page then cannot tell "product not found" from "the server broke."

Catch the exception in the controller method that called the service. Do not add a global handler class such as `@RestControllerAdvice` or `@ControllerAdvice`. Each controller stays responsible for its own returns.

Suggested names:

- `ProductNotFoundException` for a missing product
- `InvalidProductException` for a bad product field
- `OrderNotFoundException` for a missing order
- `InvalidOrderException` for a rejected checkout
- `LoginFailedException` for a bad email or password
- `InvalidCartException` for a bad saved-cart quantity

## How the UI is layered

```text
URL
  -> Router
    -> Page component
      -> Service
        -> Controllers
```

A page is a component that owns one route. When the URL changes, the router shows that page component. Shared pieces live in `components/`. API calls and cart state live in services.

| Piece | Job |
| --- | --- |
| Router | Map a URL to a page component. Read route values such as `:id`. Send the user to another page after save, login, or checkout. |
| Page component | The landing screen for one route. Load data, keep page state, and react to clicks. Put page components in `ui/src/app/pages/`. |
| Shared component | A reusable piece used by more than one page, such as the store header. Put these in `ui/src/app/components/`. |
| Service | Call the API with `HttpClient`, or hold UI state such as the cart. Put services in `ui/src/app/services/`. |
| Observable | The result of an HTTP call. The service returns it. The page subscribes, then stores the data or the error. |

Look at `pages/api-check/` and `services/backend-api.ts`. The page asks the service for data. The service returns an Observable and does not know about the page. The page subscribes and updates what the template shows.

`app.html` stays the starter screen at `/`. New store screens are page components on their own routes. Do not turn the starter screen into the store.

Use `routerLink` or the router to move between pages. Do not send the browser to a full page reload for in-app links.

## REST API

The Spring Boot app is a REST API. A URL names a resource. The HTTP method says what to do with that resource.

| Method | Use in this store | Idempotent? |
| --- | --- | --- |
| `GET` | Read products, one order, the current user, or a saved cart | Yes. Repeating the call does not change data. |
| `POST` | Create a product or an order, or log in | Create is not idempotent. Two identical creates can make two rows. |
| `PUT` | Replace one product, or replace a saved cart | Yes. Sending the same body twice leaves the same result. |
| `DELETE` | Remove one product | Yes. A second delete of the same id still leaves that product gone, and still returns `204`. |

Idempotent means a second identical request leaves the server in the same state as the first. Safe means the request does not change data. `GET` is both.

Every endpoint has an expected return: an HTTP status and, when there is a body, JSON. The controller tasks list those returns. In Bruno, check the status code as well as the body.

`SampleController` is the small `GET` already in the project. It returns the text `hello world`. Store endpoints return JSON.

## CORS

The Angular UI and the Spring Boot API are different origins. The UI is `http://localhost:4200` or a Netlify site. The API is `http://localhost:8080`.

A browser will not let one origin call another unless the API says that origin is allowed. That permission is CORS.

`WebConfig` already allows `GET` from the local UI and from Netlify. Checkout and admin writes also need `POST`, `PUT`, and `DELETE`. A JSON write sends the `Content-Type` header. After login, protected calls also send `Authorization`. The browser asks first with an `OPTIONS` request. If CORS does not allow the method or the header, the UI call fails even when Bruno works. Bruno is not a browser, so it does not enforce CORS.

## Angular errors

When an HTTP call fails, `HttpClient` puts the failure on the Observable error path. The page reads `error.status`.

| Status | What it means | What the page should say |
| --- | --- | --- |
| `404` | The API answered. That product or order does not exist. | Not found. |
| `400` | The API answered. The data was rejected. | The field or checkout problem. |
| `401` | The API answered. The token is missing or wrong. | Sign in, or that login failed. |
| `0` | The browser never got an API answer. The backend is down, or CORS blocked the call. | Could not reach the API. |

A missing product and a stopped backend are different problems. Show a different message for each.

## Angular component files

A component is three files that work together:

| File | Job |
| --- | --- |
| HTML | The markup. It shows values from the class and sends clicks back to the class. |
| CSS | Styles for that component. |
| TypeScript | The class. It holds state, calls services, and handles events. |

`ng generate component` creates all three. `pages/api-check/` is the example already in the project: `api-check.ts`, `api-check.html`, and `api-check.css`. The TypeScript class points at the other two files with `templateUrl` and `styleUrl`.

A service is TypeScript only. It has no HTML and no CSS. Pages own the screen.

## Development process

Write tests while you build, and run them before a story is done. Most tests are unit tests. A few are integration tests. Browser and Bruno checks stay at the top of the triangle.

Each story has its own test tasks. The [testing](testing/README.md) folder explains the triangle and how to run the suites.

## Already in place

- [x] Clone the repo and create your branch.
- [x] Run the Spring Boot API locally.
- [x] Run the Angular UI locally.
- [x] Confirm `GET /api/test` from `/api-check`, including the Netlify branch site.

## Required

1. [Catalog API](01-catalog-api/README.md)
2. [Shopper pages](02-shopper-pages/README.md)
3. [Cart and checkout](03-cart-and-checkout/README.md)
4. [Admin pages](04-admin-pages/README.md)
5. [Postgres](05-postgres/README.md)

## Extra credit

6. [Authentication](06-extra-credit-auth/README.md)

Authentication is optional. Do it with Spring Security on your local backend. Do not add a hosted login service.

With authentication, also add:

- `/login` to sign in
- `/account` for the signed-in user
- `/admin` as the admin panel, with a link to manage products
- a saved cart for the signed-in user

## Extra extra credit

7. [Mobile layout](07-extra-extra-credit-mobile/README.md)

Mobile layout is optional. Use one Angular UI. Make the same pages usable at about 375px wide. Do not build a separate mobile app. See `wireframes/mobile.md`.

## Maintenance

8. [Metrics and alerts](08-maintenance-observability/README.md)

Do this story last. Add Actuator metrics, Prometheus, and Grafana. Match the notifications to TEA Attachment K: 99.9% uptime, API p95 under 2 seconds, Severity 1 when the API is down, and Severity 2 when API p95 misses the 2 second target.
