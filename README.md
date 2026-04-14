# The Content Engineering Notebook

A small Next.js 15 sample site, written in TypeScript, built as a content engineering notebook in newspaper style (white background, serif type). Built in a weekend as part of a job application for the Content Engineer role at Vercel.

Live site: https://luisminvielle.github.io/content-engineer-notebook/

## Stack

- Next.js 15 (App Router)
- TypeScript
- Static export for GitHub Pages (`output: 'export'`)
- Zero UI libraries. Plain CSS in `app/globals.css`.
- Source Serif Pro for body text, Courier Prime for code.

## Structure

```
app/
  layout.tsx              Masthead, nav, footer
  page.tsx                Front page with lede + stories
  globals.css             Newspaper styling (serif, white bg)
  posts/
    claude-code-pipeline/ Long-form on running Claude Code as a pipeline
    what-is-content-engineering/ Short essay on the role
  colophon/               About page with link to Gerät
```

## Run locally

```bash
npm install
npm run dev
```

## Deploy to GitHub Pages

```bash
npm run build
# next build with output: 'export' writes static files to ./out
# publish ./out as the GitHub Pages source
```

The `basePath` in `next.config.mjs` is set to `/content-engineer-notebook` for production so the site works under `https://<user>.github.io/content-engineer-notebook/`. Change `repoName` in `next.config.mjs` if you rename the repo.

## Why this repo exists

The Content Engineer role at Vercel asks for a technical writer who codes. I have shipped 150+ long-form technical posts for a developer audience at WeAreDevelopers and built agent-assisted content pipelines at Relocate.me. The one gap on my CV was explicit TypeScript and Next.js experience. I closed the gap in public with this repo.

Read the [colophon](/colophon/) for the long version, including a note on Gerät, the IoT security startup where I first shipped a Node.js backend to production.

## Author

Luis Minvielle · [luisminvielle@gmail.com](mailto:luisminvielle@gmail.com) · [linkedin.com/in/luisminv](https://linkedin.com/in/luisminv)
