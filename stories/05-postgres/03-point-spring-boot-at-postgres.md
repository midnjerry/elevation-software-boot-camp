# Point Spring Boot at Postgres

The Postgres driver is already in `backend/build.gradle`. Change the datasource settings in `application.properties`.

## Tasks

- [ ] Set `spring.datasource.url` to `jdbc:postgresql://localhost:5432/bootcamp`.
- [ ] Set `spring.datasource.username` and `spring.datasource.password` to the Postgres user you created.
- [ ] Remove the H2 driver class line, or replace it with the Postgres driver.
- [ ] Leave `spring.jpa.hibernate.ddl-auto=update` so Hibernate can create missing tables.
- [ ] You can turn off the H2 console. It only applies to H2.

Keep a copy of the H2 settings in comments if you want a way back. The running app should use Postgres.
