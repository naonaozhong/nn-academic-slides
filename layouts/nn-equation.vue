<script setup lang="ts">
import SlideFrame from '../components/SlideFrame.vue'
</script>

<template>
  <SlideFrame>
    <div class="nn-math-page" :class="{ 'has-geometry': $slots.figure }">
      <div class="nn-prose"><slot /></div>
      <div v-if="$slots.figure" class="nn-math-figure"><slot name="figure" /></div>
    </div>
  </SlideFrame>
</template>
