# Deployment

Francesca Digital is hosted on Vercel. The GitHub repository is [francescadigital/francesca-digital](https://github.com/francescadigital/francesca-digital). The production branch is `main`. The Vercel project is [francesca-team/francesca-digital](https://vercel.com/francesca-team/francesca-digital), and its public address is [francesca-digital.vercel.app](https://francesca-digital.vercel.app/).

## Release

1. Run `pnpm check` and verify the production build on desktop and mobile.
2. Include the main site and its portfolio case studies in the commit. Serve standalone demos from `demos/` on a separate local server. Keep demo source, local review files, backups, and credentials out of the release.
3. Push to `main` without rewriting history. Vercel builds the production deployment through the GitHub integration. Check the deployment status and confirm the public alias serves the intended revision.

`vercel.json` uses Corepack to install with the committed pnpm version and frozen lockfile. The app targets Node 24. No backend credentials are needed to build the site. Set `NEXT_PUBLIC_SITE_URL` if production needs an explicit canonical HTTPS origin. Otherwise, a Vercel production build uses `VERCEL_PROJECT_PRODUCTION_URL` when available. Builds without a known public origin omit the canonical URL and use noindex.

## Rollback

Use Instant Rollback on the Vercel project's Production Deployment panel to restore an eligible deployment. Check the production alias after rolling back. Vercel pauses automatic assignment of production domains after an instant rollback. Restore normal assignment in Vercel when ready. To revert the source change permanently, create a Git revert commit and push normally.
