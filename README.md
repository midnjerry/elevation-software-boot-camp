# elevation-software-boot-camp

Sample e-store exercise to train developers in the Angular / Spring Boot / Postgres tech stack.

## Layout

| Path | Purpose |
| --- | --- |
| `ui/` | Angular 22 storefront with routing. Netlify builds and publishes this app. |
| `backend/` | Spring Boot API and Postgres access. Each developer runs this on their own machine. |

## How a developer works

1. Create a branch named after yourself, for example `jerry`.
2. Push that branch. Netlify deploys the UI automatically to a branch URL such as `https://jerry--elevation-software-boot-camp.netlify.app`.
3. Run Postgres and the Spring Boot API locally.
4. Expose the local API with a Cloudflare Tunnel so the Netlify UI can call it over HTTPS.
5. Point the UI at that tunnel URL.

The production branch is `master`. Every other branch gets its own UI deploy.

## Local backend

The UI on Netlify is served over HTTPS, so it cannot call `http://localhost` on a developer machine. Cloudflare Tunnel gives the local Spring Boot API a public HTTPS URL. Each developer keeps their own database and API; only the UI is hosted.

## Run the UI

```bash
cd ui
npm install
npm start
```

Then open `http://localhost:4200/`.

## Netlify

The Netlify site name is `elevation-software-boot-camp`.

- Production (`master`): https://elevation-software-boot-camp.netlify.app
- Developer branch (`jerry`): https://jerry--elevation-software-boot-camp.netlify.app

`netlify.toml` builds the Angular app in `ui/` and publishes `ui/dist/ui/browser`.

1. Commit and push this repo to GitHub. Netlify can only deploy what is on the remote.
2. In Netlify, choose **Add new project** → **Import an existing project** → GitHub → `midnjerry/elevation-software-boot-camp`.
3. Use these build settings:
   - Base directory: `ui`
   - Build command: `npm ci && npm run build`
   - Publish directory: `dist/ui/browser`
   - Production branch: `master`
4. Deploy the site.
5. Open **Project configuration → Developer settings → Continuous deployment → Branches and deploy contexts → Configure**.
6. Next to **Branch deploys**, select **All**, then **Save**.

After that, a push to `jerry` publishes `https://jerry--elevation-software-boot-camp.netlify.app`. A push to `master` updates production.

## Next

- Scaffold the Spring Boot API in `backend/`
- Add Postgres with Docker Compose
- Connect this GitHub repo to Netlify using the steps above
