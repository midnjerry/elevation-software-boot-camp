# Stories

These are the stories for the boot camp e-store. Do them on your own branch. Each story is a folder. Each task in that folder is a markdown file.

The wireframes in `wireframes/` show each page. `architecture.md` shows how the UI, API, and database fit together.

Leave `app.html` as the starter page at `/`. Keep `/api-check` working.

H2 is enough until the Postgres story. The Netlify UI still calls `http://localhost:8080` on your machine.

A guest cart stays in the UI. If you do the authentication story, login saves that user's cart automatically.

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
| Service | Apply the rules: validation, stock checks, totals, not-found cases. | Know about HTTP paths or status codes, except by throwing a clear error the controller can turn into 400 or 404. |
| Repository | Load and save rows with Spring Data JPA. | Decide whether a product is valid or whether an order can be placed. |
| Entity | Map one table row to a Java object. | Call other layers. |

`SampleController` is the small example already in the project. It returns `hello world` and does not need a service or repository. Product, order, and user work does.

Put new backend classes in `net.elevationsoftware.bootcamp.backend`, the same package as `SampleController`. Suggested names:

- `Product`, `ProductRepository`, `ProductService`, `ProductController`
- `StoreOrder`, `OrderItem`, `OrderRepository`, `OrderItemRepository`, `OrderService`, `OrderController`

Use `StoreOrder` for the order entity. `Order` is a reserved word in SQL.

## How the UI is layered

```text
URL
  -> Router
    -> Page component
      -> Service
        -> Spring Boot API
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

## Development process

Write tests while you build, and run them before a story is done. Most tests are unit tests. A few are integration tests. Browser and Bruno checks stay at the top of the triangle.

See [testing](testing/README.md).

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
