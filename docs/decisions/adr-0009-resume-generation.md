# ADR-0009 — Generate the résumé offline

Status: Accepted

Generate the single-page résumé with ReportLab 4.4.9. It provides selectable
text, link annotations, deterministic output, and page-size control. The
generator reads the portfolio's English career and contact data, keeping dates
and link targets in sync. The PDF embeds a subset of Liberation Sans so viewers render it consistently.
ReportLab and the source fonts are only needed for document authoring.
Next.js serves the committed PDF with no additional build or runtime dependency.
