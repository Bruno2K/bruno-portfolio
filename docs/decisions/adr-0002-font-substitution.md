# ADR-0002 — Font substitution

Status: Accepted

Context:
The Framer template uses **PP Neue Montreal** (Pangram Pangram, commercial) for display and **Inter** for body, eyebrows, and UI. Embedding the Neue Montreal files from Framer’s CDN would both violate license terms and create a fragile remote dependency.

Decision:
- Headings / display / stats: **Geist** via `next/font/local`, weight 500 as the default heading face (weight 600/700 only for strong emphasis).
- Body / nav / eyebrows / forms: **Inter** via `next/font/local`, weights 400, 500, 700.
- Apply the measured size / line-height / letter-spacing scale from `docs/spec.md` so the substitution is optical, not a new type system.
- Enable `'tnum'` on statistic numerals.

The vendored Latin WOFF2 files are the same Geist and Inter subsets preloaded by the previous production build. Both use the SIL Open Font License 1.1. The license notices are in `src/lib/fonts/`.

Consequences:
- Glyph width will differ slightly from Neue Montreal; tracking and sizes stay identical so hierarchy matches.
- The build can load both fonts without fetching Google Fonts.
- No `@font-face` pointing at `framerusercontent.com`.
- If Bruno later licenses Neue Montreal, swap the display variable in `src/lib/fonts.ts` only.
