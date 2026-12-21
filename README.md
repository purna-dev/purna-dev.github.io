# Purna Chandra Saren

[Portfolio](https://purna-dev.github.io/) · [Edit the content](https://github.com/purna-dev/purna-dev.github.io/edit/main/index.md) · [Deployment history](https://github.com/purna-dev/purna-dev.github.io/actions)

A static Jekyll site on GitHub Pages. The introduction leads to two pull requests, their source excerpts and integration tests. Readers can try a MongoDB skill filter and switch currencies in a sample paper trade.

## Edit the page

Edit [index.md](index.md) and commit to `main`. GitHub Pages rebuilds the site automatically. Check the Actions tab if an update does not appear.

The two `---` lines enclose the YAML data. Keep the indentation and quote any value containing a colon followed by a space. The Markdown after the second line supplies the About paragraphs.

### Feature a pull request

Copy one entry in `contributions` and put the change you want readers to see first at the top. Keep the `short` label concise. The page links to the pull request at `url` and adds `/files` for the diff.

Use the permanent GitHub link to the exact lines in `source`, including the commit SHA. Set `file` and the starting `line`. Paste the excerpt under `code: |-` with consistent indentation. Put the local test result in `detail` and the PR number in `status`. The optional `tests` link should point to the integration tests at the same commit. Each PR links to its current review status on GitHub.

Both excerpts are readable without JavaScript. Removing the list also removes its section and navigation link.

### Feature a project

Copy an item under `projects`. Use `description` for what the project does, `detail` for one design decision and `stack` for a short list of tools. Link the repository in `url` and a specific implementation in `code_url`. The link text comes from `code_label`.

Each demo is optional and belongs to a project, so entries can be reordered. Leave out `demo` when adding a regular entry. Use each demo once.

- `demo: skills` uses the skills and jobs under `filter_demo`. The filter matches any selected skill, mirroring MongoDB’s `$in` operator. The first skill is selected on load and reset.
- `demo: currency` uses `currency_demo`. Supply at least two positive daily prices in `prices_usd`, a share count in `shares` and a fixed example rate in `inr_per_usd`. Only the display values change when switching currencies. All sample data stays in the browser.

## How it works

- [The layout](_layouts/portfolio.html) renders the HTML, icons and Howrah Bridge scene. It also handles the Kolkata clock, motion controls, switching between pull requests, syntax highlighting and the currency example.
- [The stylesheet](assets/site.css) includes layout, print styles and reduced-motion rules. Public Sans and Source Serif 4 are embedded as Latin WOFF2 fonts with their SIL Open Font Licenses.
- [The script](assets/site.js) handles the sample listings and copying the email address. The email link works without clipboard access.
- [Jekyll settings](_config.yml) point to the root of the GitHub Pages domain. Keep Pages set to build from `main` at `/(root)` with Jekyll enabled.

## Check a change

With Jekyll installed, run `jekyll serve` and open the local URL it prints. Check a narrow phone and a desktop viewport. Switch between contributions, follow the source links and compare the snippets with GitHub. Select Python and React together in the demo, then reset. Switch from USD to INR and back and check that the original amount returns. Check keyboard focus and pause the ferry. With reduced motion enabled the scene stays still.
