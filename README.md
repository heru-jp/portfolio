# Helmut Hums — Developer Portfolio

A single-page personal portfolio built with React, Vite and Bootstrap 5.3. It presents my background, skills, projects, experience, education and contact links in a responsive light-first design, with an optional dark theme. The output is entirely static HTML, CSS, JavaScript and images: no server, API, database, secret keys or paid services are needed for this portfolio.

## Local setup

Use Node.js 24 LTS (or a supported Node.js 22 release, at least 22.12). Open this folder in VS Code and run in the terminal:

```bash
npm install
npm run dev
```

Open the local URL printed by Vite. To check the production build:

```bash
npm run build
npm run preview
```

Vite writes the static files to `dist/`. Do not commit that folder; the workflow builds it automatically. Commit the `package-lock.json` that npm generates on your computer. Once committed you may change the workflow's install command to `npm ci` for reproducible builds.

## Edit the content

- `src/data/site.json`: name, role, about paragraphs, skill groups, work history, education, contact links, navigation labels, default theme and SEO metadata.
- `src/data/projects.json`: project descriptions, images, technologies, links.
- `public/images/`: add your own photos and screenshots. Use paths relative to `public/` in JSON, e.g. `images/sonara.png`, without a leading slash. Update the alt text too.
- `src/styles/theme.css`: edit color variables at the top for both themes. Light is the default; visitors can switch and their preference is stored locally.

To add a project, add another object to the JSON array, separated from the existing object by a comma. Example (fictional template only):

```json
{
  "id": "my-next-project",
  "name": "My next project",
  "subtitle": "Short project category",
  "description": "Explain the problem, your approach and your contribution.",
  "image": "images/project-placeholder.svg",
  "imageAlt": "Illustrative project preview placeholder",
  "tech": ["Python", "SQL"],
  "github": "TODO: Add the full repository URL",
  "demo": "TODO: Add the live demo URL if available"
}
```

The site automatically creates another project card. Links starting with `TODO` are not displayed. The same two data files are used for content and build-time page metadata. No React edits are necessary for ordinary content changes.

### Personal details to verify / replace

- In `projects.json`, add the exact Sonara GitHub URL (the repository name alone does not identify its owner) and optional live demo URL.
- Replace the profile placeholder and project placeholder with actual images when ready, updating the image paths and alt text in the JSON files.
- In `site.json`, replace the generic equestrian/agricultural business name if desired. Verify the work and education dates and descriptions before making the site public.

## Deploy to GitHub Pages (free)

1. Create a **public** GitHub repository named `portfolio` under `heru-jp` (do not initialize it with a README if you already have this project locally).
2. In `vite.config.js`, the base is already set to `'/portfolio/'`. For a repository named `<username>.github.io`, set it to `'/'`; for any other repository use `'/<repo-name>/'`. If a deployed page is blank or assets return 404, check the base path first. Also update the canonical `meta.url` in `src/data/site.json` if the website address changes.
3. In your GitHub repository, open **Settings → Pages → Build and deployment → Source → GitHub Actions**.
4. From this project folder, run:

```bash
git init
git add .
git commit -m "Build personal portfolio"
git branch -M main
git remote add origin https://github.com/heru-jp/portfolio.git
git push -u origin main
```

   If this is already a Git repository with a remote, use the existing setup instead of reinitializing it.
5. Open the **Actions** tab and select the deployment workflow. It installs dependencies, runs `npm run build`, uploads `dist/`, and deploys it to Pages.
6. When the deployment succeeds, the expected public address is `https://heru-jp.github.io/portfolio/`. Future pushes to `main` trigger new deployments.

No contact form is included. Email opens the visitor's mail client; GitHub and LinkedIn open in a new tab. The external projects are independent from this website; hosting for those apps is not included or required.

### Motion and Japanese-inspired styling

The theme variables and styling are in `src/styles/theme.css`. `src/motion.js` adds a reading-progress bar, active journey stops, subtle scroll motion and one-time section entrances using native browser APIs. Reduced-motion preferences are respected. Japanese section captions and hero labels live in `site.json`. No new dependencies or network services are required.

V4 adds scroll-driven Sakura petals at section edges, a station progress line and subtle section transitions. The Sakura colours are in `theme.css`; petal placement and movement are in `motion.js`. Motion stops when the visitor enables reduced motion. SpeechBrain and REST APIs were removed; FastAPI remains.
