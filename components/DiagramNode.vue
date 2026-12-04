<script setup lang="ts">
withDefaults(defineProps<{
  title?: string
  description?: string
  tone?: 'blue' | 'gold' | 'lavender' | 'green' | 'summary'
}>(), { tone: 'blue' })
</script>

<template>
  <div class="nn-diagram-node" :class="`nn-node-${tone}`" role="group" :aria-label="title">
    <div v-if="$slots.illustration" class="nn-node-illustration"><slot name="illustration" /></div>
    <h4 v-if="title" class="nn-node-title">{{ title }}</h4>
    <div v-if="$slots.default" class="nn-node-body"><slot /></div>
    <p v-if="description" class="nn-node-description">{{ description }}</p>
  </div>
</template>
