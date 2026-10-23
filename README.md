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

| To change…                        | Edit                                     |
| --------------------------------- | ---------------------------------------- |
| Name, tagline, intro, links       | `src/data/site.ts`                       |
| Jobs, publications, education     | `src/data/work.ts`                       |
| Notes                             | `src/content/notes/*.md`                 |
| Projects                          | `src/content/projects/*.md`              |
| Outside-work cards                | `src/content/outside/*.md`               |
| Colours and fonts                 | `src/styles/global.css` (`:root` tokens) |
| Photos and project images         | `src/assets/`                            |

### Drafts

Any note, project, or outside entry with `draft: true` in its frontmatter (and any role in `work.ts` with `draft: true`) shows up in `npm run dev` with a **Draft** label, and is left out of production builds. Use it for anything half-written.

### Writing a note

Copy `src/content/notes/how-notes-work.md`, rename it (the file name becomes the URL), and fill in the frontmatter. Notes support KaTeX math (`$inline$`, `$$display$$`), code blocks, and footnotes. New notes show up on the home page, in `/notes/`, and in the RSS feed at `/rss.xml`.

## Deploying

### GitHub Pages

`.github/workflows/deploy.yml` builds and deploys on every push to `main`. One-time setup: in the repo go to **Settings → Pages → Build and deployment → Source** and choose **GitHub Actions**.

### Vercel

Import the repo at [vercel.com/new](https://vercel.com/new). Vercel detects Astro automatically, so the defaults are right (build `npm run build`, output `dist`). Every pushed branch gets a preview URL, and `main` goes to production.

Canonical URLs and the sitemap use the Vercel domain on Vercel and `amir-refaee.github.io` everywhere else. Set a `SITE_URL` environment variable to override both, for example after adding a custom domain.
