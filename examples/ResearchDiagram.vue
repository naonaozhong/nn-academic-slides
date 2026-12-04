<script setup lang="ts">
import { useId } from 'vue'

withDefaults(defineProps<{ summary?: boolean }>(), { summary: false })
const marker = `example-${useId().replace(/:/g, '')}`
const steps = [
  { title: 'Observe', detail: 'Define variables and measurement units.', tone: 'blue' },
  { title: 'Model', detail: 'State assumptions and identify parameters.', tone: 'gold' },
  { title: 'Evaluate', detail: 'Compare predictions with independent data.', tone: 'green' },
] as const
</script>

<template>
  <div class="example-diagram" :class="{ 'is-summary': summary }" role="group" aria-label="Observe, model, evaluate: analytical workflow, not a claim of causality">
    <svg width="0" height="0" class="example-marker" aria-hidden="true"><defs><marker :id="marker" viewBox="0 0 8 8" refX="7" refY="4" markerWidth="5" markerHeight="5" orient="auto"><path d="M0 0L8 4L0 8Z" fill="var(--nn-gold)" /></marker></defs></svg>
    <div v-for="(step, index) in steps" :key="step.title" class="example-step">
      <DiagramNode :title="step.title" :description="step.detail" :tone="summary ? 'summary' : step.tone">
        <template #illustration><svg viewBox="0 0 100 50" aria-hidden="true"><path :d="index === 0 ? 'M5 35H20L27 8L35 42L45 18L54 35H95' : index === 1 ? 'M8 42Q45 0 92 15' : 'M10 40L90 8M10 40V8M10 40H94'" fill="none" stroke="var(--nn-gold)" stroke-width="2" /></svg></template>
      </DiagramNode>
      <svg v-if="index < steps.length - 1" class="example-arrow" viewBox="0 0 32 20" aria-label="Next analysis step"><path class="nn-diagram-primary" d="M2 10H29" :marker-end="`url(#${marker})`" /></svg>
    </div>
  </div>
</template>

<style scoped>
.example-diagram { width: 100%; display: grid; grid-template-columns: repeat(3, minmax(0, 1fr)); gap: 32px; }
.example-marker { position: absolute; }
.example-step { position: relative; min-width: 0; }
.example-step .nn-diagram-node { height: 190px; display: flex; flex-direction: column; justify-content: center; }
.example-arrow { position: absolute; left: 100%; top: 85px; width: 32px; height: 20px; }
.is-summary { gap: 22px; --nn-node-description-size: 18px; }
.is-summary .example-arrow { width: 22px; }
</style>
