# Hareesh Haridas — Cybersecurity Portfolio

A dependency-free static portfolio with an animated synthetic threat map, a browser-only portfolio terminal, four cybersecurity projects, professional experience, research and contact details.

## Run locally (Windows, macOS or Linux)

From the repository root:

```bash
python -m http.server 8000 --directory dist
```

Open http://localhost:8000. On Windows, use `py -m http.server 8000 --directory dist` if `python` is unavailable.

There is no backend, build step, environment variable or database. The entire deployable website is in `dist/`. The threat map is illustrative, not a live security feed.

## Repository layout

| File | Purpose |
| --- | --- |
| dist/index.html | Page sections, navigation, contact links and accessible markup |
| dist/style.css | Terminal-inspired styling, responsive layouts and reduced-motion support |
| dist/app.js | Portfolio content, terminal commands, project filters, dialogs and synthetic map |
| dist/Hareesh_Haridas_CV.pdf | Downloadable résumé; contains the phone number by request |
| scripts/check.mjs | Local source and asset validation |
| package.json | Optional Node.js validation commands |

## GitHub version control

Recommended repository: `hareeshharidias007/cybersecurity-portfolio` (private).

Create an empty **private** GitHub repository first, without a README, .gitignore or license. From inside this extracted folder, initialize and push:

```bash
git init -b main
git add .
git commit -m "Initial release: cybersecurity portfolio v1.0.0"
git remote add origin https://github.com/hareeshharidias007/cybersecurity-portfolio.git
git push -u origin main
```

Authenticate through your GitHub credential manager or GitHub CLI if prompted. Never store credentials in source code.

For subsequent updates:

```bash
git pull --ff-only
# Edit the relevant files in dist/
npm run check
git add .
git commit -m "Describe the portfolio update"
git push
```

Node.js is required only to run the optional check. No npm dependencies need installation. Optionally create a milestone tag, for example `git tag v1.0.0` followed by `git push origin v1.0.0`.

## Deploy the website

Choose a static website host that supports private repository imports and automatic Git-based deployments, such as Vercel, Netlify or Cloudflare Pages. In your hosting dashboard, connect GitHub, grant access only to this private repository, and import the project.

Use these portable project settings:

- Production branch: `main`
- Root directory: repository root
- Framework preset: Other / static site
- Build command: none (this is a buildless site)
- Static output / publish directory: `dist`
- Environment variables: none

If your hosting provider requires a build command, you can set it to `npm run build`, which validates the existing static files and does not regenerate them.

After initial hosting setup, future pushes to main can trigger automatic deployments on the connected host. Repository creation by itself does not configure hosting or automatic deployment.

Alternatively upload the four files inside `dist/` to any static web server, keeping their relative paths intact.

## Maintenance and privacy

- Update the content in index.html and app.js, then test on desktop and mobile.
- Replace the PDF at the same filename whenever you update the résumé.
- Contact details appear in both the HTML and terminal commands; update both when necessary.
- This version intentionally uses simulated threat activity and illustrative project interfaces.
- Do not commit personal credentials, employer production data, internal URLs, or proprietary detection rules.
- The source repository should remain private. A private Git repository does not make files private when its website is publicly deployed. The résumé contains the user's phone number; confirm that this is acceptable before enabling public hosting.
- The existing ChatGPT-hosted preview is independent of this exported repository. A push to GitHub will not automatically update it unless a separately supported connection or deployment workflow is established.

## Version

v1.0.0 — Current portfolio snapshot, including LinkedIn, email and downloadable CV.
