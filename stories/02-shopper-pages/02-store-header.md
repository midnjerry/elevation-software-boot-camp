# Shared store header

You are working on the highlighted piece.

```mermaid
flowchart LR
  Router["Router"]:::rest
  Page["Shopper pages"]:::rest
  Shared["Store header"]:::here
  Service["UI service"]:::rest
  Api["Spring Boot API"]:::rest
  Router --> Page
  Page --> Shared
  Page --> Service --> Api
  classDef here fill:#f6c445,stroke:#8a5a00,stroke-width:3px,color:#1a1a1a
  classDef rest fill:#e7eef6,stroke:#64748b,color:#1a1a1a
```

The wireframes show the same header on shopper pages: Store, Products, and Cart with a count. That header is a shared component, not a page. More than one page uses it, so it belongs in `ui/src/app/components/`.

A page component is the landing screen for a route. The header is not a route. The page imports the header and places it at the top of the template.

## Component files

This is the first store component you create. `ng generate component` makes three files:

- TypeScript, for example `store-header.ts`. The class, the selector such as `app-store-header`, and the cart count the template shows.
- HTML, for example `store-header.html`. The Store, Products, and Cart markup. Use `routerLink` for the in-app links. Show the count with `{{ }}`.
- CSS, for example `store-header.css`. Styles for this header only.

The class points at the other two files with `templateUrl` and `styleUrl`, the same way `pages/api-check/api-check.ts` does. Open `api-check.ts`, `api-check.html`, and `api-check.css` before you write the header.

The page that uses the header adds the header class to its `imports` array, then puts `<app-store-header />` in the page HTML.

## Tasks

- [ ] Create a shared header component in `ui/src/app/components/`.
- [ ] Link **Products** to `/products` with `routerLink`.
- [ ] Link **Cart** to `/cart` with `routerLink`.
- [ ] Show the cart item count. It can stay 0 until the cart story.
- [ ] Import the header into each shopper page component and use it in the template.

Keep `/` as the starter page in `app.html`. Do not replace that page with the store header.
