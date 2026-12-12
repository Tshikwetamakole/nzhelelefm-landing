# Nzhelele FM 103.0 Community Radio

## Publishing with GitHub Pages

GitHub Pages publishes the site at <https://tshikwetamakole.github.io/nzhelelefm-landing/>.

1. In the repository settings, open **Pages** and set the build and deployment source to **GitHub Actions**.
2. Push changes to `main` to build and deploy automatically, or run **Deploy to GitHub Pages** from the **Actions** tab using **Run workflow**.
3. Check the workflow run in **Actions**. Deployment runs only after `npm ci` and `npm run build` succeed; build or deployment errors fail the run.

To check a production build locally, run:

```sh
npm ci
npm run build
```

Vite is configured with the repository project path (`/nzhelelefm-landing/`), and the build uploads `dist/`. Keep public assets referenced using Vite's base URL so they resolve from the project path. The Zeno.FM player uses its configured HTTPS embed URL, which remains independent of the site's project path.
