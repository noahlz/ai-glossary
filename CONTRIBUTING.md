# Contributing

## Adding or editing terms

Content lives in three files:

- `glossary.md` — terms, jargon, and concepts
- `companies.md` — AI labs and the products they ship
- `whoswho.md` — AI-insider figures

`cheatsheet.md` is **auto-generated** — do not edit it by hand.

## Index markers

Every indexed term carries an HTML-comment marker:

```markdown
<!-- index: Term Name | terse one-line descriptor -->
```

Placement:

- **H3 entry:** marker on the line immediately after the `### Heading`.
- **Bold-inline entry** (companies, whoswho, glossary Frameworks): marker at the end of the entry's paragraph.
- **Inline sub-concept:** marker inline at the mention. The `| descriptor` is **required** here — the build fails without it.

The descriptor is the terse text shown in `cheatsheet.md`. Keep it to a single reminder-style line. A marker without an explicit descriptor falls back to a truncated first sentence — ask Claude to run a compression pass to author a proper one-liner.

## Regenerating the cheatsheet

After editing any content file, regenerate and commit `cheatsheet.md` alongside your changes:

```
npm install            # first time only
npm run build-cheatsheet
```

The generator (`scripts/build-cheatsheet.mjs`) requires Node 22 or later. It warns on duplicate terms and exits non-zero on malformed markers. CI runs the same command and fails if the committed `cheatsheet.md` is stale, so always commit a freshly built copy.

To inspect the full source text behind each marker (useful when authoring descriptors):

```
node scripts/build-cheatsheet.mjs --dump
```

## Tests

```
npm test
```
