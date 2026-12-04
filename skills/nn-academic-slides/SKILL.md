---
name: nn-academic-slides
description: Create or revise academic Slidev presentations using the nn Academic design system, with reusable layouts, scientifically explicit figures, local customization, rendered review, and PNG/PDF export. Use when nn Academic is requested or already configured in the presentation.
---

# nn Academic slides

Use the actual theme implementation and the supplied research material. Preserve scientific meaning and the established classical academic style. Work within the requested scope; a request for a deck does not authorize publishing a repository or installing a skill globally.

## Find the theme and its public API

Locate the theme in the supplied repository, an existing local checkout, or `node_modules/slidev-theme-nn-slides/`. If only a GitHub URL is supplied, clone it to a local directory or install the package following its USAGE.md; use a supplied tag or commit. Resolve relative paths against that located theme, not the skill's global installation directory.

Read `README.md` for an overview, `USAGE.md` for installation and commands, then `DESIGN.md` for scientific narrative, semantic colors, layout selection and props/slots. Read only the relevant files in `layouts/` and `components/` when implementing or checking an API. The theme's Tokens and design document are authoritative; do not duplicate a private copy of their full parameter tables in this skill or the new deck.

`example.md` is one runnable demonstration. `examples/` contains presentation-owned toy figures and a small diagram component; these are examples to adapt, not fixed research assets or evidence. No original prompts, reference screenshots, historical reports or previous conversation are needed.

## Build the scientific narrative

Identify the audience, scientific question, observables, assumptions, methods, evidence and open directions from the supplied content. Retain qualifications, units, sample sizes and claims. Use connected scientific prose rather than converting everything into dashboard cards.

Choose the smallest suitable existing layout. Use `nn-cover` for opening information, `nn-outline` for outline and question-driven section transitions, `nn-text` / `nn-text-figure` for prose, `nn-equation` for mathematical work, `nn-results` for figures and analytical diagrams, `nn-closing` for summary with references, and `nn-acknowledgements` for people and support. Do not invent another layout for each graph or scientific topic.

Configure `sections` once. Body pages declare `section`; dividers declare `activeSection` and `showQuestion: true`, reading their question from the shared config. A divider asks one question; subsequent slides examine it. Keep the cover's single vertical presenter arrangement. Supply a research-appropriate hero through its URL or slot; the theme deliberately has no research-specific default hero.

## Produce figures and local adjustments

Keep research data, figures, hero visuals, real portraits and funding logos in the presentation project. Import local assets through Vite or use the project's public directory. Keep all text, formulas and diagram nodes editable; do not use a full-slide image to imitate a layout.

Use established scientific plotting tools for measured data and exported scientific charts. Use simple local SVG/Vue and CSS Grid for analytic schematics and workflow diagrams; use the theme's DiagramNode / FigurePanel / caption components and semantic styles. Label arrow meaning. Give SVG markers unique ids when several slides export together. Avoid building a generic diagram framework.

Use the source kind appropriate to each figure. Explicitly distinguish real measurements, literature images, adapted figures, simulations, analytic or AI-assisted schematics and proposed frameworks. Never turn an illustrative chart into an experimental result. Keep citations near the statement or figure they support; verify external references when adding them.

State assumptions before derivations. Use `$ ... $` and `$$ ... $$`, with blank lines around mathematical content inside Vue slots. Keep ordinary derivations black and emphasize only the key final relation. State the sample unit of uncertainty and the denominator of normalization. Do not enlarge statistical bands for appearance.

Adjust a specific page with local CSS. Use the actual Token names for presentation-wide changes. Preserve the serif hierarchy, original Logo, subtle background and semantic colors. Split crowded content before reducing type. People and grants in the example are fictional visual samples; replace them only with supplied or confirmed relationships.

## Render and deliver

Check Node and pnpm availability, install declared dependencies, and install Chromium when needed. Use the USAGE.md commands appropriate to a theme checkout or consumer presentation. Run HTML build, render PNG and export PDF; the generic browser checker can be run against the new deck and discovers pages without fixed titles or page numbers.

Inspect the rendered slides, especially long titles, math, scientific labels, figure proportions, references, page-local navigation, missing metadata, Chinese fallback fonts and portrait cropping. Compare against supplied references when present. If pixels need adjustment, change the relevant local style or shared Token and rerender the affected output. Slidev PNG export clears its target directory, so use a separate directory for partial exports.

Deliver editable source and the requested export artifacts, note scientific placeholders and material limitations, and report what was actually validated. Do not claim an independent experiment, completed fit or external installation merely because a diagram or build exists.
