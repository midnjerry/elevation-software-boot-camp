# CORS for writes

You are working on the piece with the thicker border. Blue is UI, green is backend, amber is database, and purple is a third-party tool such as the browser or Bruno.

```mermaid
flowchart LR
  Ui["Angular UI"]:::ui
  Cors["WebConfig CORS"]:::backend
  Controller["OrderController"]:::backend
  Ui --> Cors --> Controller
  classDef ui fill:#bfdbfe,stroke:#1d4ed8,color:#1e3a8a
  classDef backend fill:#bbf7d0,stroke:#15803d,color:#14532d
  classDef database fill:#fde68a,stroke:#b45309,color:#78350f
  classDef third fill:#e9d5ff,stroke:#7e22ce,color:#581c87
  classDef current stroke-width:4px
  class Cors current
```

CORS is the API telling the browser which other sites may call it. The Angular UI is one origin. The Spring Boot API is another. `http://localhost:4200` and `http://localhost:8080` are different origins, even on the same machine. A Netlify page is a third origin.

`WebConfig` currently allows only `GET`. Checkout has to `POST` an order.

A REST write uses a method other than `GET`. The browser will not send `POST`, `PUT`, or `DELETE` from the Angular origin until CORS allows those methods. `GET` stays allowed so the catalog reads keep working.

A JSON `POST` also sends `Content-Type: application/json`. Before the real call, the browser sends an `OPTIONS` request and asks whether that method and header are allowed. If CORS says no, Angular sees a failed call. Bruno can still succeed, because Bruno is not a browser and does not enforce CORS.

## Tasks

- [ ] Open `WebConfig`.
- [ ] Keep the same origins: `http://localhost:*` and `https://*.netlify.app`.
- [ ] Allow `GET`, `POST`, `PUT`, and `DELETE` for `/api/**`.
- [ ] Allow the `Content-Type` header, so a JSON body can be sent.

Admin writes need `PUT` and `DELETE` too, so add them now. After login, the authentication story also allows the `Authorization` header.
