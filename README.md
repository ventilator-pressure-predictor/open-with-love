# For Chaitali

A premium, cinematic love letter from **Siddhesh** to **Chaitali**, built as a static React + TypeScript website with Framer Motion animations and Tailwind CSS.

## Run locally

```sh
npm install
npm run dev
```

Then open `http://localhost:5173`.

## Deploy with GitHub Pages (free)

The site is configured to build and deploy automatically via GitHub Actions whenever you push to `main`.

### One-time setup

1. Push this repository to GitHub (branch: `main`).
2. In your repository on GitHub, go to **Settings → Pages**.
3. Under **Build and deployment**, set **Source** to **GitHub Actions**.
4. Save. The workflow will run on the next push.

### Deploying

- Push to `main`: the workflow builds the site and deploys it automatically.
- Or trigger it manually from the **Actions** tab → **Build and Deploy to GitHub Pages** → **Run workflow**.

After the first successful deployment, the site will be live at:

```
https://<github-username>.github.io/<repository-name>/
```

### How it works

- `.github/workflows/deploy.yml` — builds on push to `main` and deploys the `dist/` folder to GitHub Pages.
- `vite.config.ts` — sets the Vite `base` path to the repository subpath automatically when running in GitHub Actions, so assets load correctly.
- No backend, database, or authentication required — fully static.

## Tech stack

- React + TypeScript
- Vite
- Tailwind CSS (v4)
- Framer Motion (animations)
- Lucide icons

## Personalize

Edit the message text in `src/App.tsx`. The optional music control starts muted and only plays after the visitor chooses to turn it on.
