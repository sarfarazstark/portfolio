# Developer portfolio

[Live demo](https://sarfaraz.fyi/) · [Projects](https://sarfaraz.fyi/projects) · [MIT License](LICENSE)

This is the source for [Sarfaraz’s portfolio](https://github.com/sarfarazstark). Fork it to publish your own work, or reuse individual components in another project. You can edit most of the site content in JSON and deploy the result as a static site without a database or CMS.

## What’s included

- **Home page:** Introduce yourself, highlight selected projects, and list your experience, education, skills by category, and contact links.
- **Project archive:** Visitors can filter your projects by technology at `/projects`.
- **Contribution calendar:** Show public GitHub and GitLab activity, refreshed at build time.
- **Downloadable resume:** Generate a PDF from a separate resume template so you can tailor it independently of the site.
- **Navigation:** A floating dock tracks the current section and supports keyboard navigation, reduced motion, light and dark themes, optional sound, and haptics on supported devices.

Built with React, TypeScript, Vite, and Tailwind CSS. The interface uses Framer Motion, Zustand, [Lucide](https://lucide.dev/), [Devicon](https://devicon.dev/), [soundcn](https://github.com/kapishdima/soundcn), and [web-haptics](https://github.com/lochie/web-haptics).

## Run locally

Install Node.js and npm. To keep your own copy on GitHub, [fork the repository](https://github.com/sarfarazstark/portfolio/fork) and use your fork’s URL in the clone command.

```sh
git clone https://github.com/sarfarazstark/portfolio.git
cd portfolio
npm install
npm run dev
```

The first run downloads Chromium to generate the resume. Open the local URL printed by Vite, usually `http://localhost:5173`.

## Make it yours

| What to change | Where to edit |
| --- | --- |
| Profile, contact links, experience, education, skills, and projects | [src/data/portfolio.json](src/data/portfolio.json) |
| Resume content | [resume/resume.json](resume/resume.json) |
| Resume layout and print styles | [resume/index.html](resume/index.html) and [resume/style.css](resume/style.css) |
| Avatar, favicons, logos, and project images | [public/](public/) |
| Theme colors and global styles | [src/index.css](src/index.css) |
| Page titles, descriptions, and domain | [index.html](index.html), [src/hooks/useSeo.ts](src/hooks/useSeo.ts), and [src/pages/](src/pages/) |

**Resume:** Starting the dev server or building the site regenerates `public/resume.pdf`. If you edit the resume while the server is running, run `npm run resume` to refresh it. Change the download filename in [Connect.tsx](src/components/sections/Connect.tsx) too.

**Activity:** Set `GH_USER` and `GL_USER` to your GitHub and GitLab usernames in your shell and hosting provider’s build environment. Set `GL_HOST` if you use a GitLab instance other than `https://gitlab.com`. Otherwise, [the activity script](scripts/fetch-activity.mjs) uses the author’s accounts. Run `npm run activity` to refresh `src/data/activity.json` locally.

**Before publishing:** Search for `Sarfaraz` and `sarfaraz.fyi` outside the JSON files. Check the name banner, footer, contact links, and the files in `public/`, including `sitemap.xml`, `robots.txt`, `llms.txt`, and `.well-known/`. Download the PDF and confirm it contains only information you want to make public.

## Build and deploy

```sh
npm run build
npm run preview
```

The build generates the PDF, refreshes contribution data, checks TypeScript, and writes the site to `dist/`. The build environment needs network access and must be able to run Chromium.

Publish `dist/` at the root of your domain. Configure your host to serve `index.html` for client-side routes so visitors can open `/projects` directly. Netlify uses the included [redirect rule](public/_redirects). On other hosts, configure the equivalent fallback without rewriting requests for existing files such as `/resume.pdf`.

## License

You can use, modify, and distribute this project for personal or commercial purposes under the [MIT License](LICENSE). Keep the copyright and permission notices in all copies or substantial portions of the software. A visible credit on your site is optional.
