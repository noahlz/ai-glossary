# Contributing

## Index markers

Mark every indexed term with an HTML-comment:

```markdown
<!-- index: Term Name | terse one-line descriptor -->
```

| Entry type | Marker placement |
|---|---|
| H3 | Line immediately after `### Heading` |
| Bold-inline (companies, whoswho, glossary Frameworks) | End of the entry's paragraph |
| Inline sub-concept | Inline at the mention; `\| descriptor` **required** — build fails without it |

The descriptor is the terse text shown in `cheatsheet.md` — a single reminder-style line. Without one, the build falls back to a truncated first sentence; run a compression pass to author a proper one-liner instead.

## Regenerating the cheatsheet

```
npm install            # first time only
npm run build-cheatsheet
```

`scripts/build-cheatsheet.mjs` (Node 22+) warns on duplicate terms and exits non-zero on malformed markers. CI fails if the committed `cheatsheet.md` is stale — always commit a fresh build.

Inspect the full source text behind each marker (useful for authoring descriptors):

```
node scripts/build-cheatsheet.mjs --dump
```

## Tests

```
npm test
```
