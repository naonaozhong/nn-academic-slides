<script setup lang="ts">
import { computed } from 'vue'
import SlideFrame from '../components/SlideFrame.vue'
import { splitColumns } from '../utils/layout'

const props = withDefaults(defineProps<{ textRatio?: number; divider?: boolean }>(), { textRatio: 52, divider: true })
const columns = computed(() => splitColumns(props.textRatio))
</script>

<template>
  <SlideFrame>
    <div class="nn-columns" :class="{ 'has-divider': divider }" :style="{ gridTemplateColumns: columns }">
      <div class="nn-prose"><slot /></div>
      <div class="nn-figure-column"><slot name="figure" /></div>
    </div>
  </SlideFrame>
</template>
