# AI Glossary

A working glossary of GenAI terminology, concepts, and jargon.

## Documents

- [`glossary.md`](./glossary.md) — Terms, jargon, and concepts.
- [`companies.md`](./companies.md) — AI labs and the products they ship.
- [`whoswho.md`](./whoswho.md) — AI-insider figures whose names get name-dropped in industry discussion.
- [`cheatsheet.md`](./cheatsheet.md) — Terse alphabetical quick-reference of every term, each linking to its full definition (auto-generated).

Editing the content files? See [CONTRIBUTING.md](./CONTRIBUTING.md) for index-marker and descriptor conventions.

## Regenerating the cheatsheet

`cheatsheet.md` is generated from `<!-- index: ... -->` markers in `glossary.md`,
`companies.md`, and `whoswho.md`. After editing any of those files,
regenerate and commit:

```
npm install      # first time only
npm run build-cheatsheet
```

The generator (`scripts/build-cheatsheet.mjs`) requires Node 22 or later. It
warns on duplicate terms (the same term appearing in more than one file)
and exits non-zero on malformed markers.

Each cheatsheet definition is the marker's terse `| descriptor` text. A new
term added without an explicit descriptor falls back to a truncated first
sentence from the source entry — ask Claude to run a compression pass to give
it a proper terse one-liner.

## Building PDFs

```
npm install          # first time only
npm run setup-pdfs   # first time only: installs pandoc and weasyprint
npm run build-pdfs
```

Regenerates the cheatsheet, then writes `glossary.pdf`, `companies.pdf`,
`whoswho.pdf`, and `cheatsheet.pdf` to `dist/` (not committed). Setup supports
macOS (Homebrew) and Debian/Ubuntu.

Each PDF shows the commit date, Git SHA, and this repository's URL under the
title and in the footer. A `-dirty` suffix means the PDF was built with
uncommitted changes, so the commit alone does not reproduce it.

The [PDFs workflow](./.github/workflows/pdfs.yml) builds the same files on every
pull request and push to `main`. Download them from the run's **Artifacts**
section, or start a run by hand with `gh workflow run pdfs.yml`.

Links between documents point to the Markdown files on GitHub. Styling lives in
`scripts/pdf/style.css`.

## Attribution

**Reseach and Synthesis:** [Claude](https://www.anthropic.com/claude) (Anthropic)

**Prompting and HITL:** [@noahlz](https://github.com/noahlz)

## License

[![CC BY-NC-SA 4.0](https://licensebuttons.net/l/by-nc-sa/4.0/88x31.png)](https://creativecommons.org/licenses/by-nc-sa/4.0/)

This work is licensed under [Creative Commons Attribution-NonCommercial-ShareAlike 4.0 International (CC BY-NC-SA 4.0)](https://creativecommons.org/licenses/by-nc-sa/4.0/).

You are free to share and adapt this material provided that you:
- **Attribute** — credit [@noahlz](https://github.com/noahlz) and link back to this repository
- **NonCommercial** — do not use the material for commercial purposes
- **ShareAlike** — distribute derivatives under the same CC BY-NC-SA 4.0 license
