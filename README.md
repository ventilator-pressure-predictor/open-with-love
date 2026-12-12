# For Chaitali

A small, cinematic love letter from Siddhesh to Chaitali, built as a static React + TypeScript website.

## Run locally

```sh
npm install
npm run dev
```

## Deploy with GitHub Pages

1. Push this repository to GitHub and use `main` as the deployment branch.
2. In **Settings → Pages → Build and deployment**, choose **GitHub Actions** as the source.
3. Push to `main` (or run the workflow from the Actions tab). The workflow builds the site and publishes `dist`.
4. After the first successful deployment, the site will be available at `https://<github-username>.github.io/<repository-name>/`.

The Vite base path is derived from `GITHUB_REPOSITORY` in Actions, so asset URLs work under the repository subpath. For local development, Vite uses `/`.

## Personalize

Edit the message text in `src/App.tsx`. The optional music control starts muted and only plays after the visitor chooses to turn it on.
