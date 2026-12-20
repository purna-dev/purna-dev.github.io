# Purna Chandra Saren · Portfolio

**Live website:** https://purna-dev.github.io/

A static portfolio built with Jekyll, HTML, CSS and a small amount of JavaScript. GitHub Pages builds and hosts it. No npm install, API key, database or paid hosting is required.

## Update the content

1. Edit [`index.md`](https://github.com/purna-dev/purna-dev.github.io/edit/main/index.md).
2. Change the introduction, projects, technology groups, experience or education.
3. Commit to `main`. GitHub Pages rebuilds automatically; the **Actions** tab shows the deployment result.

The section between the two `---` lines is YAML front matter. Keep its indentation and quote text containing colons. The Markdown below the closing `---` supplies the About paragraphs. Normal content updates need only this file.

### Add a project

Copy an entry under `projects:`. Describe what works today, and include one concrete implementation choice. Link to a live demo only when it is deployed and usable.

```yaml
  - title: Your project
    type: Backend project
    description: "What it does and who it helps."
    detail: "One implementation decision worth exploring."
    stack: [Python, FastAPI, PostgreSQL]
    url: https://github.com/purna-dev/your-repository
    code_url: https://github.com/purna-dev/your-repository/blob/main/README.md
    code_label: Read the implementation
```

The optional `contribution:` block highlights one open-source contribution. Keep its status accurate: a submitted pull request is not a merged contribution. Remove the whole block to hide it.

### Edit the filter example

`filter_demo:` contains the question, explanation, skill choices, sample listings and source link. It illustrates the Job Listings API's MongoDB `$in` rule: a listing matches if it has **any** selected skill. Selecting nothing gives no matches. These are explicitly labelled sample listings, evaluated locally without an API call.

Keep at least one skill and one sample. Sample skills should use the same spelling as the filter choices. The first skill is the default and reset selection. The example appears after the first project, so keep the Job Listings API first or update the example to match the featured project.

Without JavaScript, the initial selection is rendered by Jekyll and the full portfolio remains readable. The example and education use native HTML disclosures. The email address and social links always work; copying an email is an optional enhancement.

## Files

| File | Purpose |
| --- | --- |
| `index.md` | Personal content, projects, experience and example data |
| `_layouts/portfolio.html` | Semantic HTML and small inline SVG icons |
| `assets/site.css` | Design tokens, embedded font, responsive and print styles |
| `assets/site.js` | Optional skill filtering and email copying |
| `assets/ROBOTO-LICENSE.txt` | License for the embedded Roboto font |
| `_config.yml` | Jekyll and site URL settings |

## Design

The site uses a slate-blue and cool-grey palette, clear type hierarchy and project rows with specific implementation notes. No third-party scripts, analytics, autoplay, tracking or visitor storage are used. Roboto's Latin variable font is embedded in the stylesheet, so no Google Fonts request is made by visitors. Roboto is distributed under the SIL Open Font License included in `assets/ROBOTO-LICENSE.txt`.

Typography and state treatments are informed by [Material's typography guidance](https://material-web.dev/theming/typography/). The site implements its own small CSS system; it does not ship the Material component library. [Brittany Chiang](https://brittanychiang.com/) and [Lee Robinson](https://leerob.com/) were references for clear work histories and direct writing, respectively.

| Token | Colour |
| --- | --- |
| Page | `#F7F8FA` |
| Soft surface | `#EDF1F4` |
| Raised surface | `#FFFFFF` |
| Main text | `#243846` |
| Body text | `#4C5E69` |
| Secondary text | `#5E6C76` |
| Accent | `#34566D` |
| Selected control | `#DAE6EE` |
| Divider | `#CFD8DE` |

Keyboard focus indicators, a skip link, 48px primary controls, responsive layouts and reduced-motion support are included. Hover and disclosure transitions are brief; the system's reduced-motion preference disables them and smooth scrolling.

## Publishing

In **Settings → Pages**, keep **Deploy from a branch → main → /(root)**. Keep Jekyll enabled; do not add `.nojekyll`. A YAML error can prevent a build. Fix the indentation or quotation marks and commit again; check Actions for the result.

See [GitHub's publishing-source documentation](https://docs.github.com/en/pages/getting-started-with-github-pages/configuring-a-publishing-source-for-your-github-pages-site).

Keep new project case studies in Markdown first. If a backend becomes useful later, add it separately and keep this portfolio static.
