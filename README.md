# Portfolio

A static portfolio site built with Astro. It builds to plain HTML and CSS in
`dist/`, ships no JavaScript to the browser, loads no fonts, analytics or
third-party scripts, and is free to host on GitHub Pages.

## Preview it

Needs Node.js 22 or newer.

```sh
npm install
npm run dev        # http://localhost:4321, reloads as you edit
npm run build      # writes the finished site to dist/
npm run preview    # serves dist/ exactly as it will be published
```

To open the dev server from another device on your network, run
`npm run dev -- --host`.

## Where things are

| What | Where |
|---|---|
| Your name, intro, contact links, About text | `src/site.config.ts` |
| Projects, one Markdown file each | `src/content/projects/` |
| Skills page, plain Markdown | `src/content/skills.md` |
| Resume | `public/resume.pdf` (you add this file) |
| Colours, fonts, spacing | `src/styles/global.css` |
| Page layouts | `src/layouts/` and `src/pages/` |
| Deploy on push to `main` | `.github/workflows/deploy.yml` |

Anything still marked `TODO` is highlighted in yellow on the site.
`npm run todos` lists every one that is left.

## Add a project

1. Copy `src/content/projects/_template.md` to a new file in the same folder.
   The file name becomes the address: `load-test-rig.md` is published at
   `/projects/load-test-rig/`.
2. Fill in the fields at the top:
   - `title`, `summary`, `role`: required.
   - `result`, `period`, `stack`: optional; leave a line out to hide it.
   - `order`: lower numbers are listed first.
   - `featured: false` keeps the page but takes it off the home page.
   - `draft: true` leaves it out of the site.
3. Write the page below the second `---` in ordinary Markdown.

No layout code changes are needed.

## Publish on GitHub Pages

One-time setup:

1. Create a repository on GitHub. Name it `<your-username>.github.io` to get
   the address `https://<your-username>.github.io/`. Any other name, such as
   `portfolio`, is published at `https://<your-username>.github.io/portfolio/`.
   Both work without changing any file. On a free GitHub account the
   repository must be public.
2. In the repository on GitHub: **Settings > Pages > Build and deployment >
   Source**, choose **GitHub Actions**.
3. Push this folder to the `main` branch:

   ```sh
   git init -b main
   git add .
   git commit -m "Portfolio site"
   git remote add origin https://github.com/<your-username>/<repository>.git
   git push -u origin main
   ```

After that, every push to `main` builds and publishes the site. Progress is
under the repository's **Actions** tab, and the live address is shown under
**Settings > Pages**.
