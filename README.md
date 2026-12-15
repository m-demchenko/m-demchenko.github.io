# Maksym Demchenko | QA Engineering Portfolio

Static English-language portfolio with responsive dark design and approved PDF resume. No frontend build or runtime dependencies.

## Preview
Open `index.html` with the `assets/` folder beside it, or run `npm run serve` and visit http://127.0.0.1:4173.

## Tests
```sh
npm install
npx playwright install
npm test
```
The tests check identity, navigation, anchors, PDF download, contact and project URL destinations, viewport overflow and keyboard navigation. Configured for desktop Chromium/Firefox/WebKit and mobile Chromium/WebKit. External availability is not asserted. GitHub Actions runs tests on PRs and pushes to main. Commit the generated `package-lock.json` after installation and switch CI to `npm ci`.

## Publish
Create a public repository named `m-demchenko.github.io` under GitHub account `m-demchenko`, or use the existing one. Copy all files from this folder to the repository root, including the hidden files and folders. Commit through a feature branch and merge a pull request into main. In GitHub Settings → Pages → Build and deployment choose Deploy from a branch, main, / (root), Save. Expected address: https://m-demchenko.github.io/. This package does not deploy itself. CI tests and the Pages branch deployment are separate.

## Maintenance
Edit `index.html` to update content or styles. Replace the PDF in `assets/` to update the resume. Review public contact details before publishing. No static test counts or unverified CI metrics are included. MCP integration readiness is described without claiming live Jira connectivity.

## Validation of this delivery
Chromium DOM checks using Playwright passed at 1440, 768, 390 and 320 px widths (HTML loaded via `set_content` due to browser navigation restrictions in the authoring environment). Navigation anchors, keyboard skip link, contact URL values, overflow and absence of console/page errors were checked. The Node server returned the PDF with the correct MIME type and identical file bytes. Browser-initiated PDF download, the TypeScript suite itself, Firefox/WebKit execution and external link availability still need to be verified locally or in CI. The npm dependency cache was unavailable, so no lockfile is included yet.
