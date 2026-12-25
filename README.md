# Purna Chandra Saren

[Portfolio](https://purna-dev.github.io/) · [Edit the content](https://github.com/purna-dev/purna-dev.github.io/edit/main/index.md) · [Deployment history](https://github.com/purna-dev/purna-dev.github.io/actions)

This static Jekyll site pairs three projects with examples from their integration tests. The examples are written walkthroughs. No database, payment service or model runs in the browser. The open-source section links to merged pull requests, code excerpts and tests.

## Edit the page

Edit [index.md](index.md) and commit to `main`. GitHub Pages rebuilds the site automatically. Check the Actions tab if an update does not appear.

The two `---` lines enclose the YAML data. Keep the indentation and quote any value containing a colon followed by a space. The Markdown after the second line supplies the About paragraphs.

### Feature a project

Copy an entry under `projects` and give it a unique lowercase `id` that can be used as a URL fragment. Keep the title, stack and description short. Use `detail` for one engineering decision. Link to the repository with `url`, the implementation with `code_url` and the relevant test with `tests`. Use `code_label` for the implementation link. Update `projects_note` if the relationship between the projects changes.

For a walkthrough, supply an `example` heading and a list of `scenarios`. Each scenario has a short `label` and a list of `steps` with a `label` and a `value`. The first scenario appears by default. With JavaScript disabled, all examples appear with their headings. The site uses examples from the linked tests, so check those links before changing the expected outcomes.

### Feature a pull request

Copy one entry in `contributions` and put the change you want readers to see first at the top. Keep the `short` label concise. The page links to the pull request at `url` and adds `/files` for the diff.

Use the permanent GitHub link to the exact lines in `source`, including the commit SHA. Set `file` and the starting `line`. Paste the excerpt under `code: |-` with consistent indentation. Put a short name for the test in `detail` and the PR number in `status`. The optional `tests` link should point to the relevant tests at the same commit. Each PR links to its current review status on GitHub.

All excerpts are readable without JavaScript. Removing the list also removes its section and navigation link.

## How it works

- [The layout](_layouts/portfolio.html) renders the HTML, icons and Howrah Bridge scene. It also handles the Kolkata clock, motion controls, switching between pull requests and syntax highlighting.
- [The stylesheet](assets/site.css) includes layout, print styles and reduced-motion rules. Public Sans and Source Serif 4 are embedded as Latin WOFF2 fonts with their SIL Open Font Licenses.
- [The script](assets/site.js) handles the project scenarios and copying the email address. The email link works without clipboard access.
- [Jekyll settings](_config.yml) point to the root of the GitHub Pages domain. Keep Pages set to build from `main` at `/(root)` with Jekyll enabled.

## Check a change

With Jekyll installed, run `jekyll serve` and open the local URL it prints. Check a narrow phone and a desktop viewport. Switch between contributions, follow the source links and compare the snippets with GitHub. Switch between scenarios on each project, confirm each shows the expected result, and check the layout in both themes. Check keyboard focus and pause the ferry. With reduced motion enabled the scene stays still.
