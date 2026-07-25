# Deployment Guide — GitHub Pages

## Setup (one time)

1. Create a GitHub repo named `electronics-dashboard`
2. Push your code to the `main` branch

## Deploy

```bash
npm run deploy
```

This builds the project and pushes `dist/` to the `gh-pages` branch.

3. In your repo Settings → Pages → set Source to **Deploy from branch: `gh-pages`**
4. Your site will be live at: `https://<your-username>.github.io/electronics-dashboard/`

## After each change

Just run `npm run deploy` again — it rebuilds and republishes automatically.

## Local preview of production build

```bash
npm run build
npm run preview
```

Open the URL shown (usually `http://localhost:4173/electronics-dashboard/`).

## Changing the repo name

If you name your GitHub repo something other than `electronics-dashboard`, update `base` in `vite.config.js`:

```js
base: '/your-repo-name/'
```

Then re-deploy.
