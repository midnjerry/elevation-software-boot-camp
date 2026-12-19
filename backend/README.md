# Backend

Spring Boot API for the boot camp e-store.

The API starts on H2, an in-memory database, so you can run it before installing Postgres.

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

Open the H2 console at `http://localhost:8080/h2-console` and connect with:

- JDBC URL: `jdbc:h2:mem:bootcamp`
- User: `sa`
- Password: leave blank

Each developer hosts this on their own machine and exposes it with Cloudflare Tunnel so their Netlify UI can reach it. The root README has the IntelliJ, JDK 27, and Cloudflare steps.
