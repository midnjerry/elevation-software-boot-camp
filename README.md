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
