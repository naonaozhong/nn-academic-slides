<script setup lang="ts">
import { computed } from 'vue'
import Citation from './Citation.vue'
import { sourceLabels, type SourceKind } from '../utils/provenance'

interface Panel { src: string; alt: string; label?: string; href?: string }
const props = withDefaults(defineProps<{
  src?: string
  alt?: string
  label?: string
  panels?: Panel[]
  columns?: number
  caption?: string
  source?: string
  href?: string
  kind: SourceKind
}>(), { columns: 1 })
const images = computed(() => props.panels ?? (props.src ? [{ src: props.src, alt: props.alt ?? '', label: props.label, href: props.href }] : []))
</script>

<template>
  <figure class="nn-scientific-figure">
    <div class="nn-figure-panels" :style="{ '--nn-panel-columns': columns }">
      <div v-for="(panel, index) in images" :key="index" class="nn-figure-panel">
        <span v-if="panel.label" class="nn-panel-label">{{ panel.label }}</span>
        <a v-if="panel.href" :href="panel.href" target="_blank" rel="noopener noreferrer"><img :src="panel.src" :alt="panel.alt" /></a>
        <img v-else :src="panel.src" :alt="panel.alt" />
      </div>
    </div>
    <figcaption>
      <span v-if="caption">{{ caption }}</span>
      <span class="nn-figure-source">{{ sourceLabels[kind] }} <Citation v-if="source || href" :href="href">{{ source || 'View source' }}</Citation></span>
    </figcaption>
  </figure>
</template>
