# AI Glossary

GenAI terminology, concepts, and jargon.

## Content files

- `glossary.md` — terms, jargon, concepts
- `companies.md` — AI labs and the products they ship
- `whoswho.md` — AI-insider figures
- `cheatsheet.md` — auto-generated; never edit by hand

## Required reading

| Before editing... | Read |
|---|---|
| `glossary.md`, `companies.md`, or `whoswho.md` | [CONTRIBUTING.md](./CONTRIBUTING.md) — index markers, descriptors, cheatsheet regeneration |

Scripts and scaffolding need no extra reading beyond this file.

## Regenerating the cheatsheet

After editing a content file, regenerate and commit `cheatsheet.md`:

```
npm install            # first time only
npm run build-cheatsheet
```

CI fails if the committed `cheatsheet.md` is stale — always commit a fresh build. Requires Node 22+.

## Tests

```
npm test
```
