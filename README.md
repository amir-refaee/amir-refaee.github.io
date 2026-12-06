# amir-refaee.github.io

My personal site. Built with [Astro](https://astro.build) and Tailwind CSS, deployed to GitHub Pages and Vercel from the same code.

## Run it locally

Needs Node 22.23 or newer; CI uses Node 24 (see `.nvmrc`).

```bash
npm install
npm run dev        # http://localhost:4321
```

`npm run build` writes the static site to `dist/`, and `npm run preview` serves that build.

## Where things live

| To change…                            | Edit                                     |
| ------------------------------------- | ---------------------------------------- |
| Name, tagline, links, menu            | `src/data/site.ts`                       |
| Home page intro                       | `src/content/about.md`                   |
| Jobs, publications, skills, education | `src/data/work.ts`                       |
| Projects                              | `src/content/projects/*.md`              |
| Outside-work cards                    | `src/content/outside/*.md`               |
| Colours and fonts                     | `src/styles/global.css` (`:root` tokens) |
| Photos and project images             | `src/assets/`                            |

### Adding a project

Copy a file in `src/content/projects/`. The `summary` is the one-liner people see first; the Markdown body, image, and links show when the row is expanded. `current: true` puts it under **Now**, anything else goes under **Earlier**.

## Deploying

### GitHub Pages

`.github/workflows/deploy.yml` builds and deploys on every push to `main`. One-time setup: in the repo go to **Settings → Pages → Build and deployment → Source** and choose **GitHub Actions**.

The repo name decides the address: `amir-refaee.github.io` is served from the domain root, and any other name from `/<repo>/`. The workflow detects this, so write internal links as `withBase('/path/')` to work in both.

### Vercel

Import the repo at [vercel.com/new](https://vercel.com/new). Vercel detects Astro automatically, so the defaults are right (build `npm run build`, output `dist`). Every pushed branch gets a preview URL, and `main` goes to production.

### Site URL

Canonical URLs and the sitemap use `https://amir-refaee.github.io` on both hosts. To change it, for example after adding a custom domain, set `SITE_URL` in both places: as a GitHub Actions repository variable (**Settings → Secrets and variables → Actions → Variables**) and as a Vercel environment variable.
