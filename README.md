# elevation-software-boot-camp

Sample e-store exercise to train developers in the Angular / Spring Boot / Postgres tech stack.

## Layout

| Path | Purpose |
| --- | --- |
| `ui/` | Angular 22 storefront with routing. Netlify builds and publishes this app. |
| `backend/` | Spring Boot API and Postgres access. Each developer runs this on their own machine. |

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

### 3. Push your branch

After you make a change and commit it, push your branch to GitHub:

```bash
git push -u origin jerry
```

Replace `jerry` with your branch name. Netlify then deploys your UI to `https://jerry--elevation-software-boot-camp.netlify.app`.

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

## Check the backend from the UI

The Angular starter page stays in place. Use the API check page to confirm the API is running.

1. Keep the backend running.
2. In a second terminal, start the UI:

```bash
cd ui
npm install
npm start
```

3. Open `http://localhost:4200/api-check`. If the page shows **hello world**, the UI reached `http://localhost:8080/api/test`.

## Configure Cloudflare

Your Netlify site is HTTPS. It cannot call `http://localhost:8080` on your laptop. Cloudflare Tunnel gives the API a public HTTPS URL.

### 1. Install cloudflared

On Windows, open PowerShell and run:

```bash
winget install --id Cloudflare.cloudflared
```

On macOS:

```bash
brew install cloudflared
```

Close the terminal and open a new one so the `cloudflared` command is available.

### 2. Start the tunnel

Keep the backend running. In a new terminal, run:

```bash
cloudflared tunnel --url http://localhost:8080
```

Wait until the terminal prints a URL like:

```text
https://random-words.trycloudflare.com
```

Copy that URL. Leave this terminal open. Closing it stops the tunnel.

Open `https://random-words.trycloudflare.com/api/test` in a browser, using your real tunnel URL. You should see `hello world`.

Each time you start a new tunnel, Cloudflare gives you a new URL.

### 3. Put the tunnel URL in your branch

Open `ui/public/config.json` and replace the URL with your tunnel URL. Use no trailing slash:

```json
{
  "apiBaseUrl": "https://random-words.trycloudflare.com"
}
```

Commit that file on your branch and push it:

```bash
git add ui/public/config.json
git commit -m "Point UI at my Cloudflare tunnel"
git push
```

Netlify rebuilds your branch from that file. Open `https://jerry--elevation-software-boot-camp.netlify.app/api-check`. If the page shows **hello world**, your Netlify UI reached the backend on your machine.

If you restart the tunnel, put the new URL in `ui/public/config.json`, commit, and push again.
