# Backend

Spring Boot API for the boot camp e-store.

The API stores its data in Postgres, so products and orders survive a restart. The tests still run on in-memory H2 and do not need Postgres.

Open the `backend` folder in IntelliJ IDEA. The first Gradle sync downloads JDK 27. Then run `Application.java`.

You can also start it from a terminal:

```bash
cd backend
./gradlew bootRun
```

On Windows:

```bash
cd backend
gradlew.bat bootRun
```

The API listens on `http://localhost:8080`. Confirm it is running with `GET http://localhost:8080/api/test`, which returns `hello world`.

Each developer hosts this on their own machine. The Netlify UI calls `http://localhost:8080` after Chrome asks for permission. The root README has the IntelliJ and JDK 27 steps.

## Database

Start Postgres in Docker before the API:

```bash
cd backend
docker compose up -d
```

That runs Postgres 18 on `localhost:5432` with database `bootcamp`, user `postgres` and password `postgres`. The data lives in a Docker volume, so it is still there after `docker compose down` and `up`. To start over with an empty database, run `docker compose down -v`.

Hibernate creates the tables on first start, and the 10 seed products load when the catalog is empty. To look at the tables:

```bash
docker compose exec postgres psql -U postgres -d bootcamp -c '\dt'
```

pgAdmin works too. Connect to host `localhost`, port `5432`, with the same login.

To go back to H2, swap the datasource lines in `src/main/resources/application.properties` for the commented H2 ones.

## Logins

The API adds two local users when the user table is empty. They are for this exercise only.

| Email | Password | Role |
| --- | --- | --- |
| `admin@example.com` | `admin123` | Admin |
| `alex@example.com` | `shopper123` | Shopper |

Sign in with `POST /api/login`, then send the token back as `Authorization: Bearer <token>`. Product writes need the admin token. `/api/me` and `/api/cart` need any token.

Tokens live in memory, so restarting the API signs everyone out. Saved carts are in Postgres and come back on the next sign-in.
