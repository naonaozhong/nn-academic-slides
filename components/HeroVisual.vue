<script setup lang="ts">
import { sourceLabels, type SourceKind } from '../utils/provenance'
withDefaults(defineProps<{ src?: string; alt?: string; source?: string; kind?: SourceKind }>(), { kind: 'schematic' })
</script>

<template>
  <figure class="nn-hero-visual">
    <div class="nn-hero-art"><slot><img v-if="src" :src="src" :alt="alt ?? ''" /></slot></div>
    <figcaption>{{ sourceLabels[kind] }} {{ source }}</figcaption>
  </figure>
</template>
