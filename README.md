# Rostyslav Panas - portfolio

Static bilingual React + TypeScript + Vite portfolio. Ukrainian is the default language; the visitor's language selection is stored locally. Prepared for the repository `tysko6363/portfolio` on GitHub Pages.

## Run and verify

```sh
npm ci
npm test
npm run build
npm run preview
```

Open the URL printed by Vite with `/portfolio/` appended. `vite.config.ts` sets `base: '/portfolio/'`. The site uses section anchors rather than routes, so refreshes do not require a server rewrite.

## Content and assets

- `src/content.ts`: names, contacts, project descriptions, external links, technology lists and Ukrainian/English copy.
- `src/main.tsx`: page composition, interactive geometry viewer, accessible gallery and workflow tabs.
- `public/demo/`: real precomputed Tutor outputs and their SHA-256 provenance manifest.
- `public/images/`: three reviewed Neluni screenshots, the real Tutor interface, and a rendered preview of the author's plugin drawing. Only Android system bars were cropped; no UI or results were generated.
- `public/documents/threaded-joints.pdf`: the original drawing supplied by the author, displayed as a saved plugin output. The preview is a direct PDF rendering. It is separate from the interactive geometry examples.
- `public/og.png`: original typographic Open Graph card.

No API keys, login, analytics or backend are required. Neluni and Unity source code are excluded. The game is labeled as a prototype. The geometry viewer is labeled **Interactive Demo** because it replays prepared engine output.

## Regenerate the mathematical examples

Use `scripts/export_demo.py` with the existing Tutor project path. Install its Python dependencies first. The script imports and runs the real engine; it does not reimplement the mathematics.

```sh
python scripts/export_demo.py ../engineering-graphics-ai-tutor
```

The JSON is rendered as polylines and marks in SVG. Projection coordinates come directly from the engine. Changing the selected step, view or zoom does not call AI.

## Publish after approval

The GitHub Actions workflow installs locked dependencies, checks demo integrity, builds the site and deploys `dist` to Pages. The repository must use `main` and Pages source **GitHub Actions**. GitHub authentication and the owner's publication approval are required before creating public repositories or pushing files.

Expected URL after successful deployment: `https://tysko6363.github.io/portfolio/`. This is a target URL, not a claim that deployment has occurred.

For another account/repository, update `base`, canonical URL and Open Graph URL in `index.html`, then update project/contact links in `src/content.ts`.

## Accessibility

Semantic landmarks and headings, skip link, visible focus, native select and range controls, keyboard-operable tabs, dialog with Escape dismissal/focus restoration, image alternatives and reduced-motion support. Manual screen-reader testing is still advisable.

## Verification boundary

TypeScript and production builds, dependency audit, local browser checks and demo integrity tests are available. Local browser checks are not post-deployment HTTPS verification. Links to unpublished repositories are hidden until the repositories exist.
