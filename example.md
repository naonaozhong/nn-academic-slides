---
theme: ./
title: From Observations to a Testable Model
layout: nn-cover
titleLines: [From Observations, to a Testable Model]
researchIdentity: Scientific Modeling
subtitle: A small, editable demonstration of nn Academic
presenter: Example Researcher
affiliation: Example University
event: Research Discussion
date: December 2026
sections:
  - id: motivation
    title: Motivation
    description: Define the scientific question and observables
    question: How can a small model explain a structured observation?
  - id: methods
    title: Methods
    description: State assumptions and derive a prediction
    question: Which assumptions make a low-dimensional model testable?
  - id: results
    title: Results
    description: Compare predictions and identify their limits
    question: What does the model capture, and what remains unexplained?
transition: none
drawings:
  enabled: false
---

<script setup>
import coverSurface from './examples/assets/cover-surface.svg'
</script>

::hero::

<img :src="coverSurface" alt="Analytic wireframe surface and a gold trajectory; conceptual illustration, not measured data." />

---
layout: nn-outline
title: Outline
showDescription: true
---

---
layout: nn-text
title: A Focused Scientific Question
section: motivation
---

## Separate observations, assumptions, and evidence

A compact model can describe a structured signal without explaining every source of variability.

<KeyStatement>Which features should a scientific model explain?</KeyStatement>

Use <span class="nn-emphasis">explicit observables</span>, defined units, and testable predictions. A useful related perspective is dimensionality reduction of neural recordings. <Citation href="https://doi.org/10.1038/nn.3776">(Cunningham &amp; Yu, 2014)</Citation>

---
layout: nn-text-figure
title: Observations and Representations
section: motivation
textRatio: 52
divider: true
---

<script setup>
import { toyFigure } from './examples/figures'
</script>

## A constructed example

The response is a known sinusoid plus a prescribed perturbation. The circular phase portrait shows the unperturbed two-channel model.

- Blue curves show analytic coordinates.
- Gold marks the initial point.
- These are <span class="nn-emphasis">synthetic illustrations</span>, not experimental evidence.

<DefinitionBlock>

**Representation:** a chosen coordinate system for describing the observable variables.

</DefinitionBlock>

::figure::

<ScientificFigure :src="toyFigure('phase')" alt="Unperturbed phase portrait with channel 1 equal to cos(t), channel 2 equal to sin(t)." kind="schematic" caption="The unperturbed two-channel model." source="Unit circle, not a fitted neural manifold." />

---
layout: nn-outline
title: Outline
activeSection: methods
showQuestion: true
---

---
layout: nn-equation
title: State the Model Before Interpreting It
section: methods
---

## A one-coordinate model with explicit residual variability

For $t\in[0,2\pi]$, define the observed response and the model prediction as

$$
y(t)=\sin t+0.15\sin(5t),\qquad \hat y(t)=\sin t.
$$

<EquationBlock emphasized number="1">

$$
e(t)=y(t)-\hat y(t)=0.15\sin(5t).
$$

</EquationBlock>

The residual is prescribed by construction. Its amplitude is 0.15 in arbitrary units; this is not an estimated uncertainty or a standard error.

---
layout: nn-equation
title: One Curve, Three Dimensions
section: methods
---

<script setup>
import { dimensionalityFigure } from './examples/figures'
</script>

## Match the equation to the object

Consider a circle in the plane $x_3=0$:

$$
f(\theta)=(\cos\theta,\sin\theta,0).
$$

<DefinitionBlock>

One angle specifies position **locally**. The full circle spans a plane inside a three-coordinate space.

</DefinitionBlock>

<EquationBlock emphasized>

$$
d_{\mathrm{int}}=1,\quad d_{\mathrm{span}}=2,\quad N=3.
$$

</EquationBlock>

<p class="nn-math-note">Here span dimension means a linear span. The periodic angle is not one global Euclidean coordinate chart.</p>

::figure::

<ScientificFigure :src="dimensionalityFigure()" kind="schematic" alt="A circle centered at the origin in the plane x3=0, projected from three-dimensional space." caption="One local coordinate; a two-dimensional span; a three-dimensional ambient space." source="Exact analytic construction, not measured data." />

---
layout: nn-results
title: Linear Readout and Unobserved Directions
section: methods
textRatio: 52
panelLayout: vertical
---

<script setup>
import { linearReadoutFigure } from './examples/figures'
</script>

**Task:** recover $z_1$ while ignoring $z_2$.

Use two linearly independent coding directions:

$$
\mathbf{x}=z_1\mathbf{a}+z_2\mathbf{b},\qquad
\widehat z_1=\mathbf{w}^{\top}\mathbf{x}.
$$

The constraints identify each vector's role:

$$
\underbrace{\mathbf{w}^{\top}\mathbf{a}=1}_{\text{Preserve }z_1},\qquad
\underbrace{\mathbf{w}^{\top}\mathbf{b}=0}_{\text{Suppress }z_2}.
$$

<KeyStatement>

Require $\mathbf{w}\perp\mathbf{b}$; the coding directions need not be orthogonal.

</KeyStatement>

::statement::

## Extract one coordinate while suppressing another.

::figures::

<FigurePanel title="Exact vector directions" :src="linearReadoutFigure()" alt="a=(1,0), b=(1,1), w=(1,-1), drawn at the same scale; w and b form a right angle." />

::caption::

<FigureCaption kind="schematic">This noiseless construction shows exact linear accessibility. It does not establish noise robustness or a biological readout mechanism.</FigureCaption>

---
layout: nn-outline
title: Outline
activeSection: results
showQuestion: true
---

---
layout: nn-results
title: Compare the Response and Its Residual
section: results
panelLayout: pair
---

<script setup>
import { toyFigure } from './examples/figures'
</script>

- The dominant sinusoid captures the slow component.
- A faster component remains in the residual.
- The residual is known from the generating equation.

<KeyTakeaway>This construction illustrates model checking; a real model needs independent validation.</KeyTakeaway>

::statement::

## Describe what is captured and what remains unexplained.

::figures::

<FigurePanel label="a" title="Constructed response" :src="toyFigure('response')" alt="One cycle of sin(t) plus 0.15 sin(5t)." />
<FigurePanel label="b" title="Prescribed residual" :src="toyFigure('residual')" alt="Residual 0.15 sin(5t), on the same vertical scale as the response." />

::caption::

<FigureCaption number="1" kind="synthetic" source="Constructed response and residual model.">(a) Response in arbitrary units. (b) Residual on the same scale. No error band or experimental uncertainty is implied.</FigureCaption>

---
layout: nn-results
title: Combining Independent Estimates
section: results
textRatio: 48
panelLayout: vertical
---

<script setup>
import { gaussianErrorFigure } from './examples/figures'
</script>

Assume independent, unbiased Gaussian errors with known positive variances:

$$
X_i=z+\varepsilon_i,\qquad
\varepsilon_i\sim\mathcal N(0,\sigma_i^2).
$$

Use precision weights:

<EquationBlock emphasized>

$$
\widehat z=\sum_i w_iX_i,\qquad
w_i=\frac{\sigma_i^{-2}}{\sum_j\sigma_j^{-2}}.
$$

</EquationBlock>

<KeyTakeaway>Combining estimates reduces variance under these assumptions. Bias or correlation changes the result.</KeyTakeaway>

::statement::

## Keep the assumptions and the visual scales explicit.

::figures::

<FigurePanel title="Analytic error densities on shared axes" :src="gaussianErrorFigure()" alt="Three zero-centered Gaussian densities on identical axes: standard deviations 2, 1, and the combined square root of 0.8." />

::caption::

<FigureCaption kind="schematic">These are analytic error distributions over observations, not posterior densities or measured uncertainty. Both horizontal and vertical scales are shared.</FigureCaption>

---
layout: nn-results
title: A Framework for Scientific Evaluation
section: results
fullWidth: true
panelLayout: vertical
---

<script setup>
import ResearchDiagram from './examples/ResearchDiagram.vue'
</script>

::statement::

## Give each arrow a scientific meaning.

::figures::

<div style="display: flex; flex-direction: column; justify-content: center; gap: 30px">
<SubsectionHeading>Analysis Workflow</SubsectionHeading>
<ResearchDiagram />
</div>

::caption::

<FigureCaption kind="proposed">Arrows indicate successive analysis steps. They do not establish causal relationships between scientific variables.</FigureCaption>

---
layout: nn-closing
title: Conclusion & Key References
---

<script setup>
import references from './examples/references.json'
import ResearchDiagram from './examples/ResearchDiagram.vue'
</script>

<ResearchDiagram summary />

::references::

<ReferenceList :references="references" />

::conclusion::

<ConclusionBlock label="Perspective">Define observables, state assumptions, and test predictions. An illustrative construction motivates an analysis; independent data establish its practical value.</ConclusionBlock>

---
layout: nn-acknowledgements
title: Acknowledgements
acknowledgements:
  labName: Example Research Group
  description: A small team and its collaborators
  notice: Illustrative people and institutions only; no actual collaboration or funding is claimed.
  featured: { name: Example Advisor, role: Principal Investigator }
  members:
    - { name: Researcher A, contribution: Analysis }
    - { name: Researcher B, contribution: Modeling }
    - { name: Researcher C, contribution: Visualization }
  collaborators:
    - institution: Example Institute A
      people:
        - { name: Collaborator A, contribution: Theory }
        - { name: Collaborator B, contribution: Methods }
  funding: []
---
