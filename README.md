<p align="center"><img src="assets/elevation-software-logo.png" alt="Elevation Software" width="40" height="48" align="middle">&nbsp;<strong>Elevation Software</strong></p>

# elevation-software-boot-camp

Sample e-store exercise to train developers in the Angular / Spring Boot / Postgres tech stack.

See [architecture.md](architecture.md) for the Angular, Spring Boot, and database layout. See [stories/README.md](stories/README.md) for the work to implement the store.

## Layout

| Path | Purpose |
| --- | --- |
| `ui/` | Angular 22 storefront with routing. Netlify builds and publishes this app. |
| `backend/` | Spring Boot API and Postgres access. Each developer runs this on their own machine. |
| `architecture.md` | Diagrams for the Angular UI, Spring Boot API, and database. |
| `stories/` | Stories and tasks for the catalog, shopper pages, admin pages, Postgres, tests, extra-credit authentication, extra-extra-credit mobile layout, and maintenance metrics matched to the TEA SLA. |

## How to start

This boot camp uses one shared GitHub repo. Each developer clones that repo, then works on a personal branch.

### 1. Clone the repo

Open a terminal and run:

```bash
git clone https://github.com/midnjerry/elevation-software-boot-camp.git
cd elevation-software-boot-camp
```

That copies the project onto your machine and moves you into the project folder.

### 2. Create your branch

Stay on `master` only as the starting point. Create a branch named after yourself, using lowercase letters and no spaces. For example, if your name is Jerry:

```bash
git switch -c jerry
```

Check that you are on your branch:

```bash
git branch
```

The current branch is marked with `*`. Do your boot camp work on that branch.

### 3. Commit your work

A commit saves a snapshot of your files on your branch. Do this on your own branch, not on `master`.

See what changed:

```bash
git status
```

Stage the files you want to keep, then commit:

```bash
git add .
git commit -m "Add the catalog API"
```

`git add .` stages the changes in the repo. `git commit` saves them with a short message. Write a message that says what you did.

### 4. Push your branch

After you commit, push your branch to GitHub:

```bash
git push -u origin jerry
```

Replace `jerry` with your branch name. The first push needs `-u`. Later pushes on that branch can be `git push`. Netlify then deploys your UI to `https://jerry--elevation-software-boot-camp.netlify.app`.

Do not push to `master`. Keep your work on your branch.

## Install IntelliJ IDEA

Download IntelliJ IDEA from [https://www.jetbrains.com/idea/download/](https://www.jetbrains.com/idea/download/).

Install Community edition.  It's free.

## Open the backend and download JDK 27

The backend needs JDK 27. The project downloads that JDK for you the first time Gradle runs. You do not need to install JDK 27 yourself.

1. Start IntelliJ IDEA.
2. Choose **Open**.
3. Select the `backend` folder inside `elevation-software-boot-camp`.
4. If IntelliJ asks to load the Gradle project, accept it.
5. Wait for the first Gradle sync to finish. This downloads Gradle, project libraries, and JDK 27. The first run can take several minutes.

## Run the backend locally

1. In IntelliJ, open `src/main/java/net/elevationsoftware/bootcamp/backend/Application.java`.
2. Click the green Run arrow next to `main`.
3. Wait until the Run window shows `Started Application`.

The API listens on `http://localhost:8080`. Open `http://localhost:8080/api/test`. You should see `hello world`.

You can also start it from a terminal:

```bash
cd backend
./gradlew bootRun
```

On Windows, use `gradlew.bat bootRun`.

## Install Bruno

Download Bruno from [https://www.usebruno.com/downloads](https://www.usebruno.com/downloads).

Install the desktop app for your system. It's free. Bruno is an API client you use to call the backend by hand.

1. Keep the backend running.
2. Start Bruno.
3. Create a collection, then a new request.
4. Set the method to **GET** and the URL to `http://localhost:8080/api/test`.
5. Send the request. The response body should be `hello world`.

Use Bruno the same way when you add product, order, and login endpoints. The stories list the URLs and the status codes to expect.

A `GET` has no body. A `POST` or `PUT` sends JSON. In Bruno, set the body to JSON and send the fields the story lists. Bruno then adds `Content-Type: application/json`. Without that header and body, the API cannot read the product or the order.

## Install Visual Studio Code

Download Visual Studio Code from [https://code.visualstudio.com/](https://code.visualstudio.com/).

Install the current release. It's free.

## Install Node.js

The UI needs Node.js 24. Download the Node.js 24 LTS installer from [https://nodejs.org/](https://nodejs.org/).

After it installs, open a new terminal and check:

```bash
node -v
npm -v
```

`node -v` should show `v24` or later.

## Open the UI and run it locally

1. Start Visual Studio Code.
2. Choose **File**, then **Open Folder**.
3. Select the `elevation-software-boot-camp` folder.
4. Choose **Terminal**, then **New Terminal**.
5. Start the UI:

```bash
cd ui
npm install
npm start
```

6. Open `http://localhost:4200`. You should see the Angular starter page.

Leave that terminal running while you work. Stop the UI with `Ctrl+C`.

## Check the backend from the UI

The Angular starter page stays in place. Use the API check page to confirm the API is running.

1. Keep the backend running.
2. Keep the UI running.
3. Open `http://localhost:4200/api-check`. If the page shows **hello world**, the UI reached `http://localhost:8080/api/test`.

## Check the Netlify site

Keep the backend running on your machine. The Netlify UI calls `http://localhost:8080` on that same machine.

1. Open your branch site in Chrome. For example, `https://jerry--elevation-software-boot-camp.netlify.app/api-check`.
2. Chrome asks whether the site can connect to apps on this computer. Click **Allow**.
3. If the page shows **hello world**, the Netlify UI reached the backend on your machine.

## Run the tests

Run the tests as you build. A story is not done while either suite is failing. See [stories/testing](stories/testing/README.md) for the test triangle and what to cover.

Most tests are unit tests of one service or one page. A smaller set checks an API route with the database. Use Bruno and the browser only for a few end-to-end checks.

Backend, from the `backend` folder:

```bash
./gradlew test
```

On Windows, use `gradlew.bat test`.

UI, from the `ui` folder:

```bash
npm test
```

If that stays open, it is watching for changes. Press `q` or `Ctrl+C` after the tests pass. To run once and exit:

```bash
npx ng test --watch=false
```

Run both commands again before you push.
