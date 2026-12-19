# CORS for writes

You are working on the highlighted piece.

```mermaid
flowchart LR
  Ui["Angular UI"]:::rest
  Cors["WebConfig CORS"]:::here
  Controller["OrderController"]:::rest
  Ui --> Cors --> Controller
  classDef here fill:#f6c445,stroke:#8a5a00,stroke-width:3px,color:#1a1a1a
  classDef rest fill:#e7eef6,stroke:#64748b,color:#1a1a1a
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
