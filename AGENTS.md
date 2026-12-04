# nn Academic

Read README.md for an overview, USAGE.md for installation and the entry point, DESIGN.md for the shared design and public API, and skills/nn-academic-slides/SKILL.md when making presentations in this style.

- Use Slidev's layouts, components, slots and styles directly. Prefer a few clear functions to new frameworks or configuration layers.
- Keep shared visual parameters in styles/tokens.css. Use local CSS for a single-page exception.
- Runtime theme files must not import examples, materials, local history or export artifacts. Research-specific content belongs to the consuming presentation.
- Preserve the single vertical-information cover, original Logo and semantic color meanings.
- Distinguish measured data, simulations, literature images, schematics and proposed relationships. Preserve scientific qualifications and cite actual sources.
- Use `$ ... $` / `$$ ... $$` in Markdown. Leave blank lines around mathematics in Vue slots.
- example.md is the sole complete demo; scripts/check_slides.mjs is the browser check entry. See USAGE.md for build and export commands.
- Keep materials/, .local/, Summary/, exports/, private research, build outputs and caches out of the GitHub source and theme package.
