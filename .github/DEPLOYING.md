# Deploy the website

Pull requests build the site without deploying. Pushes to `develop` build and upload the Pages artifact. The deploy job runs only in `clampy-js/clampy-js.github.io` when `PAGES_DEPLOY_ENABLED` is `true`.

## Enable deployment

1. Leave **Custom domain** empty in the repository's Pages settings. The site uses `https://clampy-js.github.io/`.
2. In **Settings → Pages**, set **Source** to **GitHub Actions**.
3. In **Settings → Secrets and variables → Actions → Variables**, set `PAGES_DEPLOY_ENABLED` to `true`.
4. Push to `develop`. Check the deployment URL in the workflow, then test the home page, `/generic/`, and a missing page.

Set `PAGES_DEPLOY_ENABLED` to `false` to stop future deployments. This does not roll back a deployment that already ran.
