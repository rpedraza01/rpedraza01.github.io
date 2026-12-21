# rodrigopedraza.com

My personal site: portfolio, blog and film photos. Built with [Astro](https://astro.build) and deployed to GitHub Pages.

## Run it locally

```sh
npm install
npm run dev      # http://localhost:4321
npm run build    # production build in dist/
```

## Where things live

| What | Where |
| --- | --- |
| Blog posts | `src/content/blog/*.md` |
| Projects | `src/content/projects/*.md` |
| Photos | `src/content/photos/*.md` (images in `src/assets/uploads/`) |
| Experience, skills, education, community, testimonials | `src/data/resume.ts` |
| Name, links, contact form key | `src/site.ts` |
| Colors and fonts | `src/styles/global.css` |

## Editing without code

The repo is set up for [Pages CMS](https://pagescms.org). Sign in at https://app.pagescms.org with GitHub, open this repo, and you can write posts and upload photos in the browser. Saving commits to `master`, and the site redeploys automatically.

## Adding a photo by hand

Put the image in `src/assets/uploads/`, then create `src/content/photos/my-photo.md`:

```md
---
title: Morning on the MAX
image: ../../assets/uploads/max-morning.jpg
alt: A MAX light rail train crossing the Steel Bridge at sunrise
date: 2024-06-01
camera: Leica M6
film: Portra 400
location: Portland, OR
featured: true
---
```

## Deploys

Every push to `master` runs `.github/workflows/deploy.yml`, which builds the site and publishes it to GitHub Pages at rodrigopedraza.com.
