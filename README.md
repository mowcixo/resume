# Personal resume project

Personal resume project built using [JSON Resume](https://jsonresume.org/).

The repository stores the resume data in `resume-en.json` and `resume-es.json` and a custom
`jsonresume-theme-stackoverflow` theme. On every push to `master` that touches the resumes or the
theme, a GitHub Actions workflow validates the JSON, regenerates the HTML (and PDF when the
`PDFSHIFT_API_KEY` secret is configured) and publishes them to GitHub Pages.

## Requirements

- Node.js 20 (see `.nvmrc`)
- npm

## Local usage

```bash
npm install
npm run validate        # validate both resumes against the JSON Resume schema
npm run build           # generate resume-en.html and resume-es.html
npm run build:en        # only English
npm run build:es        # only Spanish
npm run serve:en        # preview at http://localhost:4000
```

## PDF generation

PDFs are generated in CI with [Playwright](https://playwright.dev/) (Chromium), so no external
API key is required. Locally you can run `npm run build:pdf` after installing a Chromium-based
browser (set `CHROME_PATH` if it is not on your PATH).

## Links

* [Tool to generate json schema from LinkedIn profile](https://chrome.google.com/webstore/detail/json-resume-exporter/caobgmmcpklomkcckaenhjlokpmfbdec/related)