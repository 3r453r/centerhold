# Centrehold

A meeting place for ideas. Live at [centrehold.com](https://centrehold.com).

This repository is the canonical source of every published essay: the markdown under
`src/content/essays/` is the text of record, and the site is built from it. Pushing to `main`
publishes.

## Shape

- `src/content/essays/*.md` -- the essays. One file per piece; frontmatter carries the title,
  lane, number, dates and a one-line description. What is here is published; drafts do not
  live in this repository.
- `src/pages/` -- the site: landing, essay index, essay pages, the Assumptions register, about.
- `src/styles/site.css` -- shared palette and navigation. The homepage uses the still bridge print in `public/keystone.png`.
- `src/plates/NN.json` -- ordered illustration list for each numbered essay. Give each plate
  a descriptive `alt`, a short `caption` and a `before` anchor. Use an empty string for the
  first anchor, then unique opening words from successive top-level paragraphs or headings.
  Put the matching 4:3 illustrations in `public/plates/NN/1.svg`, `2.svg` and so on. The
  build checks that each anchor and file exists. Text and footnotes stay in the Markdown.

The story details in `public/etchings/` sit outside the reading column. The dated phone edition at `public/centrehold.pdf` is a static collection of the seven illustrated essays. Refresh that edition when revising the essays.

## Lanes

- **Foundations** -- the Assumptions register (A0) and the two opening essays. Read in order;
  everything downstream cites them.
- **Timeless** -- exposition of settled positions.
- **Applied** -- contemporary contested ground, each essay deriving explicitly from the
  foundations and steelmanning the strongest opposing view before answering it.
- **Event horizon** -- positions taken under uncertainty, dated and labelled as such.

## Build

```
npm install
npm run dev      # local preview
npm run build    # static output in dist/
```

Node 22. Deployed by Cloudflare Pages on push to `main` (build `npm run build`, output `dist`). The
`www` -> apex redirect is a zone-level Redirect Rule in Cloudflare, not a file here.

## Licence

Text (c) the author. Code in this repository is MIT.
