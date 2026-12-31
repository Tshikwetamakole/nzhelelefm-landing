# Nzhelele FM 103.0 Community Radio

## Publishing with GitHub Pages

GitHub Pages publishes the site at <https://nzhelelefm.org.za/>.

1. In the repository settings, open **Pages** and set the build and deployment source to **GitHub Actions**.
2. Set the custom domain to `nzhelelefm.org.za` in **Settings → Pages**.
3. Configure the domain's DNS for GitHub Pages: set the apex (`@`) A records to `185.199.108.153`, `185.199.109.153`, `185.199.110.153`, and `185.199.111.153`; set `www` as a CNAME to `tshikwetamakole.github.io`.
4. After DNS has updated and GitHub Pages verifies the domain, enable **Enforce HTTPS** in **Settings → Pages**.
5. Push changes to `main` to build and deploy automatically, or run **Deploy to GitHub Pages** from the **Actions** tab using **Run workflow**. Check the workflow run in **Actions**; deployment runs only after `npm ci` and `npm run build` succeed.

To check a production build locally, run:

```sh
npm ci
npm run build
```

Vite builds from the domain root (`/`), and `public/CNAME` adds the custom domain to the deployed Pages artifact. The build uploads `dist/`. Keep public assets referenced using Vite's base URL. The Zeno.FM player uses its configured HTTPS embed URL, which is independent of the site's domain.

The production build prerenders the homepage and station sections as standalone HTML pages. Presenter profiles use `/presenters/<presenter-id>/`, and programme profiles use `/programmes/<programme-id>/`. Each page gets its own title, description, canonical URL, social-sharing metadata, Schema.org organization/site/page data, and breadcrumb structured data; the build writes `sitemap.xml` into `dist/`, and `robots.txt` points crawlers to that sitemap. Update `src/data/routes.ts` when adding public pages.

The shared live player stays mounted while visitors navigate between internal routes. A service worker caches the homepage, listening and schedule shells plus same-origin assets for repeat visits and offline browsing; the live stream itself still requires an internet connection. The web manifest and station app icons support adding the site to a device home screen.

The DNS records supplied for the domain currently point the apex and `www` to `102.208.231.65`; replace those website records with the GitHub Pages records above for this deployment. Leave the mail-related records, nameservers, and unrelated TXT records unchanged.
