# nn Academic · Design and Public API

## Visual and scientific principles

nn Academic combines classical academic typography with modern scientific visualization. Preserve the original nnLab Logo, near-white low-poly background, serif type, navy titles and gold rules. Prefer normal content flow and CSS Grid over positioning paragraphs individually. Do not replace a slide with a full-page screenshot or turn scientific prose into a dashboard.

Organize a report around a scientific question: define observables and assumptions, present methods, show evidence, then state what is supported and what remains open. Distinguish observations, analytic constructions, simulations, model assumptions and proposed relationships. Diagrams organize the argument; their arrows do not automatically establish causality.

## Tokens and page geometry

`styles/tokens.css` is the single source of shared visual parameters. CSS files consume these values; page-specific adjustments stay local. The logical canvas is 1280 × 720, 16:9.

| Element | Default |
| --- | --- |
| Body Header | x=48, y=20, width=1184, height=94 |
| Header gold rule | 2.25pt = 3 CSS px |
| Body usable content | y=138 through 636 |
| Header-only usable content | y=138 through 676 |
| Body Footer | x=48, y=660, width=1184, height=40 |
| Main title | 44px, bold serif |
| Full-width body | 30px / 1.26 |
| Split body | 22px / 1.16 |
| Mathematical body / display | 25px / 28px |
| Section question | 42px, navy bold |

| Semantic color | Token | Meaning |
| --- | --- | --- |
| Academic Navy | `--nn-navy` | Titles and section questions |
| Academic Gold | `--nn-gold` | Subtitles, rules, active chapter |
| Text Black | `--nn-black` | Prose and ordinary mathematical steps |
| Emphasis Red | `--nn-emphasis-red` | Selected terms and local scientific concepts |
| Statement Blue | `--nn-statement-blue` | Core statements, important definitions, final equations |
| Neutral Gray | `--nn-secondary-text` | Citations, captions and secondary text |

STIX Two Text 400/600/700 is bundled through Fontsource. Scientific axes may use sans-serif type. Chinese relies on available serif fallback fonts and needs a visual check on the target machine. The original geometric background is retained at 5% opacity on body pages and stronger at the right of covers; keep the reading region quiet.

## Layouts

Use these eight files through Slidev Frontmatter. `title` supplies the shared Header except on covers. All body layouts have a shared Footer; cover, outline, closing and acknowledgements omit it.

| Layout | Frontmatter | Content slots |
| --- | --- | --- |
| `nn-cover` | See cover fields below | Optional default content and `hero` |
| `nn-outline` | `activeSection?`, `showQuestion?`, `showDescription?` | Driven by sections config |
| `nn-text` | `section?` | Default prose |
| `nn-text-figure` | `section?`, `textRatio: 52`, `divider: true` | Default prose, `figure` |
| `nn-equation` | `section?` | Default mathematics, optional `figure` for equal columns |
| `nn-results` | `section?`, `textRatio: 33`, `divider: true`, `fullWidth: false`, `panelLayout: grid` | `statement`, default prose, `figures`, `caption` |
| `nn-closing` | `referencesTitle?`, `summaryTitle?` | `references`, default summary diagram, optional `conclusion` |
| `nn-acknowledgements` | `acknowledgements?`, `teamRatio: 42` | Optional default team content |

`textRatio` / `teamRatio` specify percentages strictly between 0 and 100. The column gap is deducted before allocating the fractions. `divider: false` preserves figure padding. `nn-results fullWidth: true` removes the prose column. Its `panelLayout` supports `grid` (2×2), `three` (1×3), `main-supporting` (left spans two rows), `vertical`, `wide` (first spans both columns) and `pair`. Choose a matching number of panels; these are visual arrangements, not scientific relationship inference.

### Cover

The cover uses a 58:42 asymmetric composition without a body Header, Footer or central line. It has a brand row, centered title region and vertical presenter information. The original Logo is always used; title and metadata remain editable text.

| Field | Purpose |
| --- | --- |
| `title`, `titleLines?: string[]` | Title; explicit semantic lines take precedence |
| `researchIdentity?`, `subtitle?` | Uppercase gold field label and optional subtitle |
| `brandName?`, `brandDescriptor?` | Defaults nnLab / Research Presentation |
| `presenter?`, `affiliation?` | Presenter and affiliation |
| `event?`, `date?`, `email?`, `advisor?`, `collaborators?` | Optional vertical metadata; missing fields disappear |
| `hero?`, `heroAlt?`, `heroSource?`, `heroKind?` | Presentation-owned image URL and provenance |

The `hero` slot accepts an imported SVG/PNG/WebP or Vue visualization. There is no research-specific default hero. Without a hero the right side stays empty. Use a fine navy structure and gold trajectory or another scientifically appropriate visual; avoid a background rectangle, shadow or decorative frame. Example:

```md
<script setup>
import hero from './figures/my-hero.svg'
</script>

::hero::

<img :src="hero" alt="Conceptual geometry; not measured data" />
```

### Shared sections and question-driven transitions

Define the ordered `sections` once in the first Frontmatter:

```yaml
sections:
  - id: methods
    title: Methods
    label: Methods
    description: State assumptions and derive predictions
    question: Which assumptions make the model testable?
```

`id` is required; `label`, `description` and `question` are optional. `label` can shorten Footer text. Legacy `navigation: [{id, label}]` is accepted when sections is absent. `utils/sections.ts` assigns numbers and finds the first matching body `section` or question-driven `activeSection`; missing pages produce text without an invalid link. Duplicate ids are rejected.

Use `layout: nn-outline` for the outline, optionally `showDescription: true`. A section divider uses the same layout with `activeSection: methods` and `showQuestion: true`. The current number is gold bold, current title navy bold, all others light gray regular. Rows retain their positions; do not add progress bars, icons or completed-state colors. The right question has a short gold rule, CORE QUESTION label and one navy question, ideally 2–4 lines. A missing question for an enabled divider is an explicit error. The slide poses a question; later content examines it.

## Authoring components

| Component | Props and slots |
| --- | --- |
| `KeyStatement` | Default slot; bright blue bold text without a default box |
| `DefinitionBlock` | Default slot; pale blue fill, small radius, no shadow |
| `Citation` | `href?`, default author–year text |
| `EquationBlock` | `emphasized?`, `number?: string or number`, default native mathematics |
| `ScientificFigure` | `src?`, `alt?`, `label?`, `panels?: {src,alt,label?,href?}[]`, `columns: 1`, `caption?`, `source?`, `href?`, required `kind` |
| `FigurePanel` | `label?`, `title?`, `src?`, `alt?`, `source?`, `href?`; default slot overrides the image |
| `FigureCaption` | Required `kind`, optional `number`, `source`, `href`; default caption text |
| `KeyTakeaway` | Optional `label` (default Key Takeaway:), default text; pale blue result summary |
| `DiagramNode` | `title?`, `description?`, `tone: blue`; default body and `illustration` slots |
| `SubsectionHeading` | `marker: true`, `rule: false`, default text; rule uses a short gold line |
| `ReferenceList` | `references: {id,authors,year,title,journal,details,href}[]` |
| `ConclusionBlock` | `label: Conclusion`, default text; pale gold block |
| `PersonProfile` | `person`, `featured?`, `arrangement: vertical or horizontal` |

`ScientificFigure` images keep their aspect ratio; per-panel labels and links are optional. Several unrelated figure sources should use separate source labels. Captions describe the figure; citations identify its origin. Keep both close to the corresponding figure or scientific statement. A bitmap's internal labels cannot become editable by placing it inside a Vue component; prefer scientific SVG/PDF-derived assets where available.

All source types share one mapping in `utils/provenance.ts`:

| kind | Label and use |
| --- | --- |
| `experimental` | Experimental data.; real measurements with an actual source |
| `literature` | Source:; an existing publication figure |
| `adapted` | Adapted from; a redrawn or modified source figure |
| `synthetic` | Synthetic data.; simulations with stated parameters |
| `schematic` | Schematic illustration.; conceptual or analytic geometry |
| `ai-schematic` | AI-assisted schematic illustration.; AI-created concepts, never experimental evidence |
| `this-work` | This work.; author-owned work with its nature explained |
| `proposed` | Proposed framework.; a relationship requiring evaluation |

### Mathematical and result slides

Use `$ ... $` inline and `$$ ... $$` for displays. Leave blank lines around mathematics inside Vue slots. Ordinary derivations are black; use EquationBlock emphasized for the final relation. State domains, units, assumptions, normalization and equality cases. Covariance eigenvalues from centered observations include the sample-size divisor; a truncated PCA display still normalizes by the full spectrum.

Organize scientific results as a clear statement, a few corresponding observations, readable panels and a shared caption. Define the sample unit for error bands; never enlarge a SEM for visual effect or treat a 2D projection as proof of a manifold. Use page-local figures, real citations and explicit simulation labels. The example's toy curves are analytic constructions, not measured recordings, fitted results or uncertainty estimates.

### Workflow, framework and summary diagrams

Use CSS Grid / Flexbox for nodes and local SVG for connections. Use unique SVG marker ids (`useId()` in Vue) so multiple slides export correctly. Do not create a diagram engine or a layout for every scientific relationship.

`DiagramNode tone` accepts blue, gold, lavender, green and summary. The first four are pale fills; summary adds the pale gold fill and fine border used for closing diagrams. Colors do not have a fixed scientific meaning. Explain primary gold arrows, secondary gray arrows, dashed hypotheses, bidirectional relationships and feedback where used. Distinguish analysis workflow from proposed scientific relationships.

A closing page defaults to 40:60 references / summary, with aligned navy headings and short gold rules. Choose 4–6 important, verified references when space allows; use gold numbers, hanging indentation, italic journal names and linked titles. The example retains real references to [Churchland et al.](https://www.nature.com/articles/nature11129), [Jazayeri & Afraz](https://doi.org/10.1016/j.neuron.2017.02.019), [Cunningham & Yu](https://www.nature.com/articles/nn.3776) and [Kobak et al.](https://doi.org/10.7554/eLife.10989) as a related-methods reading list, not as the source of the toy data.

The summary should express the argument, evidence and limitations rather than simply repeating section names. `ConclusionBlock` is optional; label untested directions Research Vision or Perspective. Diagram node count and arrangement remain content decisions.

### Acknowledgements

Provide `acknowledgements` in the page or global Frontmatter. Page data takes precedence:

```yaml
acknowledgements:
  labName: Example Group
  description: Optional group description
  notice: Illustrative people only
  featured: {name: Example Advisor, role: Principal Investigator}
  members:
    - {name: Example Researcher, contribution: Analysis}
  collaborators:
    - institution: Example Institute
      people:
        - {name: Example Collaborator, contribution: Theory}
  funding: []
```

Person fields are `{name, portrait?, role?, contribution?, affiliation?, objectPosition?}`; Funding fields are `{name, logo?, grant?}`. PersonProfile preserves role, contribution and affiliation. Portraits use cover cropping and configurable objectPosition (default 50% 35%); the generic fallback is a cartoon, not a real portrait. Featured people have a larger image and name with a fine gold separator. Institution groups use a warm near-white fill, fine gold border and no shadow.

No funding means no Funding region. No external institutions or funding means a single team column. Split large collaborations across pages rather than shrinking all text. Real names, relationships, logos and grants must come from supplied information; example people and relationships are explicitly labeled as illustrative.

## Structural components and customization

Layouts compose `SlideFrame` (footer defaults true), `SlideHeader` (title), `SlideBackground` and `SlideFooter`; use these to make a justified local layout extension. `BrandIdentity` accepts name / descriptor, `PresenterInfo` accepts name / affiliation / event / date / email / advisor / collaborators with vertical information, and `HeroVisual` accepts src / alt / source / kind plus a custom default slot. `OutlineList` accepts normalized sections / activeSection / showDescription, and `SectionQuestion` accepts question. Prefer layouts when writing ordinary slides.

Use a local CSS override for a single-page exception. Change Tokens only when intentionally changing the whole presentation. Avoid absolute disk paths and theme asset URLs starting with `/`; import packaged assets so Vite can relocate them. There is no runtime dependency on `materials/`, history, previous chat or NumPy.

## Density and visual review

Preserve type hierarchy and whitespace. Split crowded material instead of silently reducing type. Render actual pages and check title scale and breaks, original Logo, background subtlety, gold rules, figure axes and proportions, captions, semantic colors, section highlights and footer consistency. Verify new Chinese content and long titles on the target environment. HTML build, PNG and PDF export are distinct checks; math and page numbers must remain correct when all pages render together.


## Mathematical objects, labels, and local notes

When linking a formula to a figure, preserve the identity and role of each object. A readout vector, a coding direction, an axis, and a task label are different quantities. Check directions, right-angle markers, coordinate scales, and label ownership as well as spacing. If a model's coordinates or assumptions change, update its figure, annotations, alt text, and notes together. A periodic angle gives local coordinates on a circle; its linear-span dimension is distinct from its intrinsic dimension and its ambient space.

For Gaussian cue or estimate combinations, state the independence, bias, and variance assumptions. A distribution of estimation error across observations is not automatically a posterior. Keep shared axes and density scales when visually comparing precision. A schematic readout that succeeds algebraically does not identify an implemented biological mechanism.

Page-local explanations can use the existing gray `nn-math-note`, a nearby Citation, or an appropriate FigureCaption. Inspect a requested existing note treatment before reproducing it; a gray citation note and a bordered tip serve different purposes. Keep one-off treatments local. The closing layout's existing `references` and `conclusion` slots can hold a compact reference list with complete metadata and an optional Perspective / Research Vision statement; its default slot accepts an editable summary diagram.
