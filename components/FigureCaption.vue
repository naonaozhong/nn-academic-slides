<script setup lang="ts">
import Citation from './Citation.vue'
import { sourceLabels, type SourceKind } from '../utils/provenance'

defineProps<{ number?: string | number; kind: SourceKind; source?: string; href?: string }>()
</script>

<template>
  <div class="nn-shared-caption">
    <span v-if="number !== undefined" class="nn-figure-number">Fig. {{ number }}. </span><slot />
    <span class="nn-shared-source">{{ ' ' }}{{ sourceLabels[kind] }} <Citation v-if="source || href" :href="href">{{ source || 'View source' }}</Citation></span>
  </div>
</template>
