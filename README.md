# Joseph Maina Portfolio

Personal portfolio site built with React, Vite, and Tailwind CSS v4.

Live at: [josephmaina-portfolio.vercel.app](https://josephmaina-portfolio.vercel.app/)

---

## Sections

- **Hero**: role and location kicker, CTAs, a proof strip linking the three most recent projects, social links, and a portrait plate with the availability caption
- **Projects**: the home section shows the top three projects as a three-up row of browser-framed cards; `/projects` lists every project as an index row with summary stats, and case-study pages carry the full write-up with live and code links
- **About**: lead statement and bio beside a profile sheet (location, education, what I'm looking for, next up)
- **Skills**: evidence matrix mapping each tool to the projects whose public stack uses it, plus quieter rows for also-used and working-knowledge tools
- **How I work**: three engineering principles drawn from the projects
- **Contact**: labeled email form via EmailJS beside a contact datasheet (email with copy button, location, availability, GitHub and LinkedIn)

## Tech stack

- React 19
- Vite 8
- Tailwind CSS v4
- Framer Motion (active nav pill animation)
- EmailJS (contact form)

## Project structure

```
cv/
  resume.html     # earlier HTML-built CV, kept as an alternate version
src/
  components/     # one file per section
  data/
    siteConfig.js # all personal info, copy, and config
    projects.js   # project entries
    techStack.js  # skill matrix and tiers for the Skills section
  hooks/
    usePageMeta.js # per-route title and meta description
public/
  profile.jpg     # portrait photo
  resume.pdf      # CV PDF, exported from the Canva design
  og-image.png    # 1200x630 social share image
  projects/       # project screenshots (WebP)
```

## Photo and CV

1. The portrait is `public/profile.jpg`, set via `photoUrl` in `src/data/siteConfig.js`. If the file is missing, the site shows a "JM" initials avatar.
2. The CV is `public/resume.pdf`, exported from the Canva design. To update it, download the Canva design as PDF and overwrite `public/resume.pdf`. `cv/resume.html` is an earlier HTML-built CV kept for reference. `resumeUrl` in `src/data/siteConfig.js` points at `public/resume.pdf`; the hero "View CV" button and the nav Resume pill open it in a new tab, and clearing `resumeUrl` hides both.

## Customization

All personal content lives in two files:

- `src/data/siteConfig.js`: name, title, bio, engineering principles, social links
- `src/data/projects.js`: project entries (title, description, stack, image, links, case-study fields)

To add a project, drop a compressed screenshot (WebP, max ~1600px wide) in `public/projects/` and add an entry to `projects.js`. Its case-study page is built from that entry: description, context, architecture steps, build bullets, outcome, next step, proof links, optional demo account, stack, and links.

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
