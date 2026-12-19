# Install Postgres and pgAdmin

You are working on the highlighted piece.

```mermaid
flowchart LR
  Ui["Angular UI"]:::rest
  Controller["Controller"]:::rest
  Service["Service"]:::rest
  Repo["Repository"]:::rest
  Entity["Entity"]:::rest
  Db[("Postgres")]:::here
  Ui --> Controller --> Service --> Repo --> Entity --> Db
  classDef here fill:#f6c445,stroke:#8a5a00,stroke-width:3px,color:#1a1a1a
  classDef rest fill:#e7eef6,stroke:#64748b,color:#1a1a1a
```

Postgres is the database that keeps data after the backend stops. pgAdmin is the free desktop app that comes with the usual Postgres installer. Use pgAdmin to create the database and to look at the tables. You do not need a separate database tool.

For this boot camp, use the default local login:

- Username: `postgres`
- Password: `postgres`

That password is only for your machine. Do not use it on a shared server.

## Tasks

- [ ] Download the Postgres installer for your system from [https://www.postgresql.org/download/](https://www.postgresql.org/download/). On Windows, use the EDB installer linked from that page.
- [ ] Install Postgres. Include pgAdmin when the installer asks which components to add.
- [ ] When the installer asks for the `postgres` user password, set it to `postgres`.
- [ ] Leave the port at `5432`.
- [ ] Finish the install and confirm the Postgres service is running.
- [ ] Open pgAdmin. If it asks for a master password, set one you can remember. That pgAdmin password is not the database password.
- [ ] Connect to the local server with username `postgres` and password `postgres`.

If the installer already created a different password, either change the `postgres` user password to `postgres`, or write down the password you chose and use that same password in Spring Boot. The stories assume `postgres` / `postgres`.
