# Shared store header

You are working on the piece with the thicker border. Blue is UI, green is backend, amber is database, and purple is a third-party tool such as the browser or Bruno.

```mermaid
flowchart LR
  Router["Router"]:::ui
  Page["Shopper pages"]:::ui
  Shared["Store header"]:::ui
  Service["UI service"]:::ui
  Api["Controllers"]:::backend
  Router --> Page
  Page --> Shared
  Page --> Service --> Api
  classDef ui fill:#bfdbfe,stroke:#1d4ed8,color:#1e3a8a
  classDef backend fill:#bbf7d0,stroke:#15803d,color:#14532d
  classDef database fill:#fde68a,stroke:#b45309,color:#78350f
  classDef third fill:#e9d5ff,stroke:#7e22ce,color:#581c87
  classDef current stroke-width:4px
  class Shared current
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
