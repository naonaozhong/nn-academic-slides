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

```bash
pnpm run build
pnpm run screenshot
pnpm run export
```

Outputs are `dist/`, `exports/example/` (3840 × 2160 PNGs), and `exports/example.pdf`.

With the preview server running, check the rendered slides in another terminal:

```bash
pnpm run check
```

For another port: `pnpm run check -- http://127.0.0.1:3034`. The browser checker discovers slide numbers and checks content bounds, local assets, navigation, mathematics, and export state. Review line breaks, figure labels, and portrait cropping visually as well.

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
Use the existing layouts, render and review the slides, and export PNG and PDF.
Research material and audience: [provide your content here]
```
