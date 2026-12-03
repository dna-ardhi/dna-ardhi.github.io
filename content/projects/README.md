# Projects

Each `.md` file here is one card in the "Work" section and one link in the footer.
To add a project, copy a file, edit it, and rebuild. No code changes.

- Name it `<nn>-<slug>.md`. Cards appear in filename order (`03-my-app.md` comes after `02-gladcrew.md`).
- This README is ignored.

```md
---
title: Gladcrew keeps 4 jobs in one platform   # card heading (required)
short: Gladcrew              # footer link label and diagram centre; defaults to title
link: https://gladcrew.com   # optional; adds an "Open the site" link on the card, and the footer links here instead of #work
image: work/gladcrew.jpg     # optional picture instead of a diagram: a path under public/, 16:10 reads best; needs alt
mock: ayo-wrap               # optional drawn mock-up instead of a diagram: a MOCKS key in app/fragments.ts
caption: The sign-in screen.  # optional line under the image or mock-up
diagram: hub                 # hub (centre + spokes) or tree (root + branches); required unless image or mock is given
label: Gladcrew              # optional centre/root node text; defaults to short
icon: megaphone              # optional icon for the centre/root node
parts:                       # the spokes or branches, at least one (required with diagram)
  - KOLs: users              # "Label: icon", or just "Label" for no icon
  - Campaigns: calendar-range
alt: Gladcrew connects KOL management and campaigns.   # optional screen-reader text; generated if missing
---
The card's paragraph, as plain text.
```

Comments after `#` are allowed. Values are plain text: no quotes needed.

## Icons

Icons are [Lucide](https://lucide.dev/icons) names. Each one used must exist as
`public/assets/icons/ui-<name>.svg`. If it is missing, the build stops and tells you which:
download the SVG from lucide.dev ("Copy SVG" or download) and save it under that name.

Already there: calendar-range, gift, megaphone, package, sliders-horizontal, smartphone, user-cog, users.

Check your file without a full build: `yarn check:projects`.
