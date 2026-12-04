<script setup lang="ts">
import Citation from './Citation.vue'

defineProps<{ label?: string; title?: string; src?: string; alt?: string; source?: string; href?: string }>()
</script>

<template>
  <figure class="nn-result-panel">
    <header v-if="label || title" class="nn-result-panel-heading">
      <span v-if="label" class="nn-result-panel-label">{{ label }}</span>
      <span v-if="title" class="nn-result-panel-title">{{ title }}</span>
    </header>
    <div class="nn-result-panel-body">
      <slot><img v-if="src" :src="src" :alt="alt ?? ''" /></slot>
    </div>
    <figcaption v-if="source"><Citation :href="href">{{ source }}</Citation></figcaption>
  </figure>
</template>
