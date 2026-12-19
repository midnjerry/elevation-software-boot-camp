# Story: Postgres

Move the API from in-memory H2 to Postgres on your machine. The Java layers stay the same. Only the database behind JPA changes.

H2 forgets data when the backend stops. Postgres keeps products and orders after a restart.

Install Postgres and pgAdmin. For this local exercise, the database login is username `postgres` and password `postgres`.

## Tasks

1. [Install Postgres and pgAdmin](01-install-postgres.md)
2. [Create the database](02-create-the-database.md)
3. [Point Spring Boot at Postgres](03-point-spring-boot-at-postgres.md)
4. [Start and inspect](04-start-and-inspect.md)
5. [Run the store against Postgres](05-run-the-store.md)
6. [Postgres tests](06-tests.md)

## Done when

- The API uses Postgres, not H2.
- Controllers, services, and repositories did not need a rewrite.
- A backend restart keeps the catalog and orders.
- The UI still works from `http://localhost:4200` and from your Netlify branch site.
