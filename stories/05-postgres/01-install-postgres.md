# Install Postgres and pgAdmin

You are working on the piece with the thicker border. Blue is UI, green is backend, amber is database, and purple is a third-party tool such as the browser or Bruno.

```mermaid
flowchart LR
  Ui["Angular UI"]:::ui
  Controller["Controller"]:::backend
  Service["Service"]:::backend
  Repo["Repository"]:::backend
  Entity["Entity"]:::backend
  Db[("Postgres")]:::database
  Ui --> Controller --> Service --> Repo --> Entity --> Db
  classDef ui fill:#bfdbfe,stroke:#1d4ed8,color:#1e3a8a
  classDef backend fill:#bbf7d0,stroke:#15803d,color:#14532d
  classDef database fill:#fde68a,stroke:#b45309,color:#78350f
  classDef third fill:#e9d5ff,stroke:#7e22ce,color:#581c87
  classDef current stroke-width:4px
  class Db current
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
