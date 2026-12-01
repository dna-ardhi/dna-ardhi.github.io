# CLAUDE.md

This file provides guidance to Claude Code (claude.ai/code) when working with code in this repository.

@AGENTS.md

## Commands

Yarn is the package manager (`.yarnrc.yml`, `nodeLinker: node-modules`); `package-lock.json` is a leftover.

- `yarn dev`: dev server on http://localhost:3000
- `yarn build`: static export to `out/` (`output: "export"` in `next.config.ts`)
- `yarn lint`: ESLint (next core-web-vitals + typescript)

There are no tests. Check changes in the browser, on the built `out/index.html` as well as in dev.

## Architecture

A single-page portfolio (Next.js 16, React 19), exported as static HTML. The page is React markup on top of a vanilla-JS/CSS design kit in `public/assets/` that React does not own.

- `app/layout.tsx` sets the kit's theme as `data-*` attributes on `<html>` (`data-type`, `data-radius`, `data-ground`, `data-buttons`), links the kit stylesheets plus `public/page.css`, and runs an inline script that adds `m-enter`/`mo-js` classes before first paint so entrance animations wait for the kit.
- `app/kit-scripts.tsx` appends the kit's ES-module scripts (`system.js`, `motion.js`, `layout.js`, `diagrams/mount.js`) only after hydration. The kit rewrites the DOM (word masks, fragments, diagrams); loading it earlier causes a hydration mismatch that re-renders and drops its work.
- `app/page.tsx` drives the kit through attributes, not React state:
  - `data-diagram={JSON.stringify(...)}`: diagram specs (tree, hub) rendered by `diagrams/mount.js`
  - `data-moment="pinned-chapters"`: scroll moments from `public/assets/moments/`
  - `data-visual` + `data-fx`/`data-fx-params`/`data-fx-palette`: shader effects from `public/assets/effects/`
  - `data-icon`, `data-ui-loop`, `data-enter`, `data-mark`
  The comment at the top of `page.tsx` records which kit options were chosen (hero, nav, footer, palette, effect, moments) and why some were dropped; keep it current when changing them.
- `app/fragments.ts` holds kit UI fragments (window, code panel) as raw HTML strings, injected with `dangerouslySetInnerHTML` so the kit script receives its own markup unchanged. Edit them as HTML, not JSX.
- Product work cards come from `content/projects/*.md` (format in its README), parsed at build time by `app/projects.ts`; the footer's Product work column reads the same list. Add a project by adding a file, not code. `yarn check:projects` runs the parser self-check.
- `app/shared.tsx` holds contact/project URLs and the `Arrow` glyph; `app/footer-data.ts` + `site-footer.tsx` build the footer.
- `public/page.css` is page-level CSS loaded last; its `:root` palette and font tokens override the kit's.
- Asset paths are relative (`assets/...`, `page.css`, `share.jpg`) so the export works from any base path. Keep them relative.

Tailwind is installed but not wired in; styling comes from the kit's CSS classes (`wrap`, `grid`, `span-5`, `btn btn--primary`, `section`, `panel`, ...). Look in `public/assets/**/*.css` before writing new styles.

`.impeccable/` holds state for the impeccable design skill (critiques, live edits); it is not part of the site.
