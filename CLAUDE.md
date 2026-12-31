# guides.manager.io

Guides for Manager.io accounting software: a static site (Eleventy 3, Nunjucks, Tailwind, markdown-it) deployed to
GitHub Pages on every push to `main`. 86 guides in 15 sections, in English plus 69 translations, with
interactive examples. Readers are business owners new to accounting, accountants, and AI agents using the site
as a reference (`llms.txt`, `llms-full.txt` and a Markdown version of every guide are built too).

`README.md` describes the layout, how to write a guide, boxes, examples and the language set-up.
`i18n/TRANSLATING.md` is the full brief for translating. Read the relevant one before changing content; this
file only lists what is easy to get wrong.

## Commands

```
npm start                              # local server with live reload
npm run build                          # build into _site/ (about two minutes with all languages)
npm test                               # example smoke test, then link check of _site/ (build first)
node scripts/i18n.mjs status <lang>    # translations missing or out of date
node scripts/i18n.mjs check <lang>     # translation has the same labels, links, tables as its source
node scripts/i18n.mjs term <lang> "English label"   # what Manager shows for a label in that language
node scripts/widget-strings.mjs        # refresh i18n/widget-strings.json after changing example text
```

## Rules that are easy to break

- **On-screen names go in single backticks, in English, in every language**, spelled exactly as in Manager:
  `` `New Sales Invoice` ``. The build replaces each with Manager's own translation from `i18n/manager/<lang>.json`.
  Never type a translated label by hand and never translate inside single backticks.
- **Double backticks are literal text** (file names, folder names, things to type) and are left alone.
- **Prose uses correct terminology.** Where Manager's label in a language is wrong or misleading, the guide
  still shows the label as it is on screen and explains it in plain words once per guide. Do not "fix" the
  label in the guide. The fix belongs at https://translations.manager.io, and the next build then updates
  every guide.
- **`i18n/manager/*.json` and `i18n/labels.json` are downloaded from https://translations.manager.io, not kept
  in git.** The build downloads them (`translations.zip` and `en.json`); `node scripts/i18n.mjs sync` does the
  same on its own. Never edit or commit them.
- **English is the source.** A translation has only `title`, `description`, `navTitle` and `sourceHash` in its
  front matter and must keep the structure of the English guide: same headings in the same order, same
  labels, links, tables and boxes. Links are written as in English (`/section/slug/`).
- **Interactive examples share one code base** (`public/js/widgets/*.js`); only their strings are translated
  (`i18n/widgets/<lang>.json`, keyed by the English string). Every example has a static table or worked
  example beside it that says the same thing. Keep examples simple first, with extra complexity opt-in.
- **Right-to-left languages** (ar, dv, fa, he, ku, ps, ur) mirror "left" and "right" in prose.
- **Facts about how Manager behaves come from the Manager source** (https://github.com/managerhq/Manager), not from memory. Plain second-person
  prose, approachable to a beginner.

## Changing things

- **An English guide:** edit the English file only. The nightly scheduled translation run brings the
  translations in line, so do not update them, or offer to, unless asked. `status <lang>` showing the guide
  as out of date until that run is expected.
- **A translation, when asked:** bring it in line with the English guide and refresh its `sourceHash`
  (remove the line and run `stamp <lang>`). `status <lang>` must show nothing out of date and `check <lang>`
  must end with `0 with differences` for every language touched.
- **Example text:** run `node scripts/widget-strings.mjs`, then add the new strings to every
  `i18n/widgets/<lang>.json`. A missing string shows in English.
- **Site chrome text:** `i18n/ui/<lang>.json`, same keys in every language (`en.json` is the reference).
- **A new language:** `README.md`, "Languages".

## Before calling work done

1. `npm run build` succeeds.
2. `node scripts/i18n.mjs check <lang>` for each language touched: `0 with differences`.
3. `npm test`: every example `ok`, `0 broken` links.
4. For layout changes, look at a right-to-left page and a narrow screen as well.

## Boundaries

- Two public repositories are read-only references. Never edit, commit to or open pull requests against
  them from here:
  - Manager itself: https://github.com/managerhq/Manager — the authority on how the program behaves and on
    its English labels. Its translations are hosted at https://translations.manager.io and downloaded from
    there, so a change to them counts only once it is published on that site.
  - The marketing site: https://github.com/managerhq/www.manager.io — the model for this site's build,
    styling and GitHub Pages deployment.
- All translations are machine translation and have not been reviewed by native speakers. Do not describe
  them as reviewed.
- Commit or push only when asked. One standing exception: the nightly scheduled translation run may push a
  single commit to `main` without asking, if the commit changes only files under `src/translations/`,
  `status` shows nothing out of date and `check` ends with `0 with differences` for every language touched,
  and `npm run build` and `npm test` pass. If any of these fails it pushes nothing and reports why.
