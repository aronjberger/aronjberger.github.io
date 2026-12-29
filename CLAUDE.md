# CLAUDE.md

This file provides guidance to Claude Code (claude.ai/code) when working with code in this repository.

## What this is

Aron Berger's personal portfolio site (https://aronberger.com): a single-page Astro site plus a 404 page. It was converted from Hugo and the Toha theme, and is meant to keep that look. The styles are Toha's own SCSS on Bootstrap 5, trimmed to what the site uses. There is no Tailwind.

## Commands

```bash
npm run dev       # dev server at localhost:4321
npm run build     # production build to ./dist/
npm run preview   # preview the production build
npm run check     # astro check (types and templates)
```

There is no test suite or linter. `check` and `build` are the verification, and both run on every PR.

## Architecture

- **Content is in `src/data/*.json`**, not in components.
  - `site.json`: metadata, contact details, resume path, and `sections`. The `sections` array sets the order, ids and names of the homepage sections, and feeds the nav, the footer and `src/pages/index.astro`. A new section also needs an entry in the `components` map in `index.astro`.
  - `home.json`, `about.json`, `skills.json`, `experiences.json`, `education.json`: one per section. In `experiences.json`, leave out `end` for a current position. In `about.json`, soft skill `percentage` must be a multiple of 5, because each value has its own generated animation.
- **Images** are named in the JSON relative to `src/assets/images/` and resolved by `resolveImage()` in `src/utils/images.ts`, so Astro can optimize them. A wrong name fails the build.
- **Styles** are global SCSS in `src/styles/`, imported by `global.scss`. Order matters: Bootstrap, then variables, then partials. Colors for both themes are in `_variables.scss`.
- **Theme (light, dark, system)** is the `data-theme` attribute on `<html>`, saved in `localStorage` under `theme-scheme`, with dark as the default. An inline script in `Layout.astro` sets it before first paint, and `src/scripts/theme.ts` handles the menu. Keep the key and default in sync between them.
- **Icons** use `astro-icon`: Font Awesome 6 from `@iconify-json/fa6-*` (canonical names only, no aliases) with the `icon-inline` class, and local SVGs from `src/icons/`.
- **Analytics** is GoatCounter, included in production builds only.

## Constraints

- **Keep `sass` on 1.x.** Bootstrap 5 does not compile with Sass 2.
- **Keep `compressHTML: true`** in `astro.config.mjs`. The Astro default removes the spaces between inline icons and their labels.

## Deployment

- A push to `main` runs `.github/workflows/deploy.yml`, which builds and publishes `dist/` to the `gh-pages` branch. GitHub Pages serves that branch, with the custom domain set by `public/CNAME`.
- This differs from the sibling sites, which use `actions/deploy-pages`. Switching needs a repo admin to change the Pages source and the `github-pages` environment's branch policy.

## My Preferences
- Writing style
   - Don't use em dashes in any written copy (site content, commit messages, etc.). Use a comma, period, or restructure the sentence instead.
- Version Control
   - Only commit to the repo when asked.
   - Work from the develop branch. Check it out if not active before committing.
   - Do not merge to main from develop unless instructed to do so.
   - When committing, include untracked files.
   - When committing, if there are unstaged changes predating your session, please include them.
   - When committing, you should not push to origin until I tell you to.
- I will run the dev server myself in a separate session with npm run dev. You don't have to start it up yourself.
- I store our shared to-do list in TODO.md. Please create it if it doesn't exist already. To-dos should be deleted once complete, but only after I confirm this is ok.
- I don't always leave Google Chrome running. So feel free to check if it is running before launching your /claude-in-chrome skill.
