# TODO

- Make the deploy approach match the sibling sites (joelberger76 and alyssamberger3), which deploy straight from GitHub Actions with no `gh-pages` branch. All of these need to change together, or deploys will break:
  - Aron (repo admin): in Settings > Pages, change Source to "GitHub Actions".
  - Aron (repo admin): in Settings > Environments > github-pages, allow deployments from `main`. Only `gh-pages` is allowed today.
  - Update `.github/workflows/deploy.yml` to use `withastro/action` and `actions/deploy-pages`, with `pages: write` and `id-token: write` permissions.
  - Update the Deployment section of `CLAUDE.md`, then delete the `gh-pages` branch once a deploy has succeeded.
