# Joseph Maina — Portfolio

Personal portfolio site built with React, Vite, and Tailwind CSS v4.

Live at: [josephmaina-portfolio.vercel.app](https://josephmaina-portfolio.vercel.app/)

---

## Sections

- **Hero** — intro, availability status, CV link, and social links
- **About** — background and focus areas
- **Projects** — filterable project grid with screenshots, case-study pages, and project links
- **Services** — accordion listing of what I offer
- **Process** — 4-step workflow from discovery to launch
- **Skills** — animated marquee of tools and technologies
- **Contact** — email form via EmailJS and direct social links

## Tech stack

- React 19
- Vite 8
- Tailwind CSS v4
- Framer Motion (3D tilt, scroll animations)
- Lenis (smooth scroll, disabled for reduced-motion users)
- EmailJS (contact form)

## Project structure

```
src/
  components/     # one file per section
  data/
    siteConfig.js # all personal info, copy, and config
    projects.js   # project entries
    techStack.js  # skills marquee data
  hooks/
    usePageMeta.js # per-route title and meta description
public/
  profile.jpg     # add your portrait here (see below)
  resume.pdf      # add your CV here (see below)
  og-image.png    # 1200x630 social share image
  projects/       # project screenshots (WebP)
```

## Adding your photo and CV

1. Put your portrait at `public/profile.jpg` and set `photoUrl: '/profile.jpg'` in `src/data/siteConfig.js`. Until then, the site shows a "JM" initials avatar.
2. Put your CV at `public/resume.pdf` and set `resumeUrl: '/resume.pdf'` in `src/data/siteConfig.js`. The hero "Download CV" button only appears when `resumeUrl` is set.

## Customization

All personal content lives in two files:

- `src/data/siteConfig.js` — name, title, bio, services, process steps, social links
- `src/data/projects.js` — project entries (title, description, stack, image, links)

To add a project, drop a compressed screenshot (WebP, max ~1600px wide) in `public/projects/` and add an entry to `projects.js`. Its case-study page uses the project description, role, outcome, stack, and links from that entry.

## Getting started

```bash
npm install
npm run dev
```

```bash
npm run build   # production build to /dist
```

## Deployment

Connect the repo to Vercel or Netlify. Set the build command to `npm run build` and publish directory to `dist`. EmailJS keys live in `ContactFooter.jsx`; restrict allowed origins in the EmailJS dashboard.
