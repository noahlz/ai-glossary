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

Inspect the full source text behind each marker (useful for authoring descriptors):

```
node scripts/build-cheatsheet.mjs --dump
```

After editing, regenerate and commit `cheatsheet.md` — see [README.md](./README.md#regenerating-the-cheatsheet).
