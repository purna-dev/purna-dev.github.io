# Purna Chandra Saren · Portfolio

**Live website:** https://purna-dev.github.io/

A small, static portfolio built with Jekyll, HTML, CSS and plain JavaScript. Native GitHub Pages builds it. No npm install, API key, database or paid hosting is required.

## Update the portfolio

1. Open [`index.md`](https://github.com/purna-dev/purna-dev.github.io/edit/main/index.md) and click the pencil if needed.
2. Edit the text, technology lists, experience, education or projects.
3. Click **Commit changes**, add a short description, and commit to `main`.
4. GitHub Pages automatically rebuilds the site. Check the **Actions** tab for the deployment result. Publishing can take a few minutes.

`index.md` is the only file needed for normal content updates. The section between the two `---` lines is YAML front matter. Keep its indentation and quote text containing colons. The Markdown below the second `---` supplies the About paragraphs.

### Add a project

Copy an existing entry under `projects:` and edit it. Keep links accurate. Add live demo links only when there is a working deployment; current project links go to source code.

```yaml
  - title: Your project
    type: Backend project
    number: "03"
    visual: api
    description: "What it does and who it helps."
    detail: "One specific implementation decision worth exploring."
    stack: [Python, FastAPI, PostgreSQL]
    url: https://github.com/purna-dev/your-repository
    code_url: https://github.com/purna-dev/your-repository/blob/main/README.md
    code_label: Explore the implementation
```

`visual: api` uses the API illustration; `visual: market` uses the chart illustration. These are schematic visuals, not screenshots or real performance data.

## Files

| File | Purpose |
| --- | --- |
| `index.md` | All personal content and project data |
| `_layouts/portfolio.html` | Accessible HTML structure and inline icons |
| `assets/site.css` | Layout, responsive design, reduced-motion and print styles |
| `assets/site.js` | Optional request simulation, exploration markers and email copying |
| `_config.yml` | Jekyll and site URL settings |

## Publishing settings

In **Settings → Pages**, use **Deploy from a branch → main → /(root)**. GitHub runs the Jekyll build and deployment automatically. Keep Jekyll enabled; do not add a `.nojekyll` file.

If a content edit does not appear, check the most recent Pages run in **Actions**. A YAML syntax error usually means a missing quote or changed indentation in `index.md`. Fix and commit it; the previous successful site stays available while a new build runs.

Official setup reference: [GitHub Pages publishing sources](https://docs.github.com/en/pages/getting-started-with-github-pages/configuring-a-publishing-source-for-your-github-pages-site).

## Design and behaviour

- System fonts, inline SVG artwork and no third-party runtime requests.
- Content is rendered at build time and remains usable without JavaScript.
- Exploration markers track sections visited in the current page session only. There is no analytics, tracking or stored visitor data.
- The request animation is a local demonstration. It does not call a real API or display performance claims.
- Keyboard focus, a skip link, semantic headings, reduced-motion support and responsive layouts are included.
- GitHub, LinkedIn and email links are available without JavaScript.

## Future changes

Add real project case studies through Markdown first. If a backend becomes useful later, add it as a separate service and keep the portfolio static. A custom domain can be configured later after ownership and DNS are ready. No domain purchase is needed for this GitHub Pages address.
