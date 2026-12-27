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

CI fails if the committed `cheatsheet.md` is stale — always commit a fresh build.

## Building PDFs

```
npm run setup-pdfs     # first time only: installs pandoc and weasyprint
npm run build-pdfs     # writes dist/*.pdf
```

- Never commit `dist/`. `.github/workflows/pdfs.yml` builds the PDFs and uploads them as a run artifact.
- Each PDF is stamped with the HEAD commit's date, SHA, and the repo URL. `-dirty` means uncommitted changes, so build copies to share from a clean commit.
- `README.pdf` is the one-page cover sheet, built from sections of `README.md`. Keep it to one page.
- Releases are manual: `.github/workflows/release.yml` calls `pdfs.yml`, creates the tag, and publishes the zipped PDFs. Pushing a tag does nothing.
- Layout lives in `scripts/pdf/style.css` and `scripts/pdf/template.html`. After changing either, build and look at the rendered pages.
- CI tool versions are pinned in `scripts/setup-pdf-tools.sh`.
