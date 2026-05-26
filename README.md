# AI Glossary

A working glossary of GenAI terminology, concepts, and jargon.

## Documents

- [`glossary.md`](./glossary.md) — Terms, jargon, and concepts.
- [`companies.md`](./companies.md) — AI labs and the products they ship.
- [`whoswho.md`](./whoswho.md) — AI-insider figures whose names get name-dropped in industry discussion.
- [`index.md`](./index.md) — Alphabetical cross-reference of every indexed term (auto-generated).

*Coming in a later phase: `cheatsheet.md` (terse one-liners for the most-common terms).*

## Regenerating the index

`index.md` is generated from `<!-- index: ... -->` markers in `glossary.md`,
`companies.md`, and `whoswho.md`. After editing any of those files,
regenerate and commit:

```
npm install      # first time only
npm run build-index
```

The generator (`scripts/build-index.mjs`) requires Node 22 or later. It
warns on duplicate terms (the same term appearing in more than one file)
and exits non-zero on malformed markers.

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
