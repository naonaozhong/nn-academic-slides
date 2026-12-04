# Runtime assets

- `nnlab-logo.png`: unmodified user-supplied nnLab Logo; preserve its shape and colors.
- `geometric-background.jpg`: original subtle low-poly texture. Kept because replacing it would change the confirmed background.
- `demo-portrait.svg`: small, generic cartoon fallback for missing portraits; it does not identify a real person.

Import assets relative to a Vue/CSS file so Vite bundles them when this theme is installed elsewhere. A root URL such as `/logo.png` would refer to the consuming presentation's `public/` directory.

Research figures, data, real portraits, funding logos and cover hero visuals belong to the consuming presentation. The example's analytic cover visual lives under `examples/assets/` and is supplied through the cover's `hero` slot.
