# Using nn Academic

## Preview the example

Requires Node.js ≥22.12 and pnpm.

```bash
git clone https://github.com/naonaozhong/nn-academic-slides.git
cd nn-academic-slides
pnpm install --frozen-lockfile
pnpm exec playwright install chromium
pnpm run dev
```

[example.md](example.md) demonstrates the layouts and components. Its scientific figures are analytic illustrations; its people and affiliations are placeholders. Fonts and theme assets are bundled locally.

## Local review and final exports

Choose the check scope to match the change:

| Change | Review scope |
| --- | --- |
| A paragraph, formula, label, or page-local style | Open the changed page in the live preview and inspect its dependent pages. |
| A deleted page or edited notes | Check order, cross-references, and section targets; an image export may be unnecessary. |
| A shared component, Token, or layout | Check representative pages that use it; broaden to the whole deck when the impact warrants it. |
| Initial delivery or a requested final export | Run the build and browser checks, then export only the requested formats. |

With `pnpm run dev` running, open a page directly, such as `http://localhost:3030/7`. Inspect equations and their diagrams together: a correct bounding box does not establish that a label belongs to the right vector or axis.

For a selected-page PNG review, use Slidev's native range option and an isolated staging directory. Adjust the range to the current affected pages:

```bash
pnpm exec slidev export example.md --range 7-8,11 --format png --scale 2 --output exports/review/candidate
```

PNG export can clear its target directory. Keep partial exports separate from formal outputs. In directories owned by the current task, preserve the current and immediately previous valid review versions. Check the candidate before rotating it into current; remove the older previous version only after the replacement passes. User requests for immediate cleanup or current-only retention take precedence. Original assets, unrelated outputs, and the curated documentation previews are outside this cleanup scope. Use Git for source history rather than duplicating the complete deck on every edit.

For final review and delivery:

```bash
pnpm run build
pnpm run check
pnpm run screenshot
pnpm run export
```

`pnpm run check` is a whole-deck browser check, not a page-range checker; keep the preview server running. For another port use `pnpm run check -- http://127.0.0.1:3034`. It checks content bounds, local assets, navigation, mathematics, and export state. Review line breaks, figure labels, and portrait cropping visually as well.

Full outputs are `dist/`, `exports/example/` (3840 × 2160 PNGs), and `exports/example.pdf`. A successful command alone does not validate a PDF: inspect its actual page count, nonempty pages, absence of error placeholders, and representative rendered pages. When source edits resume after an export, that older PDF is not a rendering of the latest source. Base any new showcase previews on the same verified final artifact and record its source revision.

## Use the theme in a new presentation

```bash
mkdir my-talk
cd my-talk
printf '{"private":true,"type":"module"}\n' > package.json
pnpm add -D @slidev/cli@53.2.1 playwright-chromium@1.65.2
pnpm add 'slidev-theme-nn-slides@github:naonaozhong/nn-academic-slides#main'
pnpm exec playwright install chromium
cp node_modules/slidev-theme-nn-slides/example.md slides.md
cp -R node_modules/slidev-theme-nn-slides/examples ./examples
sed -i 's|^theme: \./$|theme: nn-slides|' slides.md
pnpm exec slidev slides.md
```

For a fixed version, replace `#main` with an existing tag or commit. `theme: nn-slides` is shorthand for `theme: slidev-theme-nn-slides`. A local checkout can also be used through a relative theme path.

```bash
pnpm exec slidev build slides.md
pnpm exec slidev export slides.md --format png --scale 3 --output exports/talk
pnpm exec slidev export slides.md --output exports/talk.pdf
node node_modules/slidev-theme-nn-slides/scripts/check_slides.mjs http://127.0.0.1:3030
```

For local distribution, run `pnpm pack --out /tmp/nn-academic.tgz` in the theme checkout, then install that archive in the presentation project. Each project should have its own dependency directory.

## Customize a presentation

Read [DESIGN.md](DESIGN.md) for the design principles and public API. Layout props and slots are defined in `layouts/`; reusable authoring components are in `components/`.

- Configure `sections` once; body pages declare `section`. Section dividers use `nn-outline` with `activeSection` and `showQuestion: true`.
- Edit cover metadata in Frontmatter and supply a research-specific visual through `hero` or its named slot.
- Override shared parameters from `styles/tokens.css` in your presentation's `style.css`; use local CSS for page-specific adjustments.
- Keep research figures, real portraits, funding logos, and data in the presentation project. Import assets through Vite or use the project's public directory.
- Label experimental data, simulations, literature figures, and schematics appropriately. Place citations near the statement or figure they support.
- Chinese text uses the target machine's serif fallback fonts and should be reviewed there.

## Work with an agent

Read [skills/nn-academic-slides/SKILL.md](skills/nn-academic-slides/SKILL.md) directly, or copy its folder into your agent's skill directory. The same skill is available in the installed theme package.

A starting prompt:

```text
Create academic slides using nn Academic.
Repository: https://github.com/naonaozhong/nn-academic-slides
Read skills/nn-academic-slides/SKILL.md, USAGE.md, and DESIGN.md.
Use the existing layouts. For local revisions, check affected pages only.
For final delivery, render and review the slides, then export the requested formats.
Research material and audience: [provide your content here]
```

## Reusable authoring patterns

The single [example.md](example.md) adds three self-contained analytic examples: a circle's local / linear-span / ambient dimensions using `nn-equation` with a figure slot; linear readout constraints using underbrace annotations and an exact vector diagram; and independent Gaussian estimation errors plotted on common axes. The small SVG helpers live in [examples/figures.ts](examples/figures.ts).

The README contains six previews of the template style. Full research presentations and their source metadata remain local.
