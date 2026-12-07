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

## Choose the validation scope

For a local revision, inspect the affected layouts, components and pages. Render and review only the changed pages and any pages that share the changed component. Do not rebuild or export the whole deck on every edit. Deleting a slide or changing notes may need only source, reference and navigation checks. User instructions can narrow or expand validation.

Run a full build or full export when creating the initial deliverable, when the user requests final materials, or when shared-theme changes actually require broader validation. Check the consuming presentation's package scripts and working directory before running commands; the theme root may point at a different demo.

Use a live browser preview for targeted checks; selected PNG export is another option. Slidev PNG export can clear its target directory, so partial exports must use an isolated temporary directory. If an exporter fails, a screenshot of the correct slide in the live preview can check layout; it does not prove that PDF export is correct.

## Review the scientific communication

Inspect rendered line breaks, figure proportions, labels, references, mathematical delimiters and page-local navigation. Check that axis labels, vectors, arrows and task colors refer to their intended objects, not merely that text boxes avoid overlap. Keep Vue-slot mathematics on separate lines with blank lines around it.

When rewriting a research talk, give each slide a question or claim and choose examples that support it. A mathematical illustration does not establish a biological mechanism. Keep notation consistent for stimuli, recorded activity, chosen representations, latent variables and outputs; respect the author's convention rather than imposing this example's symbols universally. When a model changes dimension or assumptions, update dependent figures, spectra, notes and references as well.

For more detailed guidance from a real production case, read [Real production lessons](references/real-production-lessons.md) when iterating on academic content, figures, scientific qualifications or the research-vision ending.

## Manage artifacts and final delivery

Keep one editable entry point per presentation. Separate source assets, disposable review files and formal exports. Reuse version control for source history; do not make a complete deck copy for every minor edit.

Within task-owned artifact directories, default to retaining at most the current and immediately previous version. After a new version has passed its intended checks, remove older versions and superseded previews. Temporary review files may be retained until the next successful revision for comparison, then removed; if the user requests immediate cleanup or current-only retention, follow that preference. Never apply artifact cleanup to user source material or unrelated files. Do not delete the last valid deliverable before its replacement passes checks.

For final delivery, export only the requested formats. Inspect the actual PDF for the expected page count, blank or error-placeholder pages, and representative rendered pages; a successful CLI message alone is insufficient. Base showcase previews on the same verified final artifact and record which source revision they represent. If editing resumes without another full export, make clear that formal exports are older than the editable source.

Deliver editable source and requested artifacts, state scientific placeholders and validation limits, and clean temporary files. Report what was actually checked. Do not claim a complete experiment, fit, full browser audit, repository publication or external installation without having done it.
