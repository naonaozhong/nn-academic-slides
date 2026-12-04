<script setup lang="ts">
import { computed } from 'vue'
import SlideFrame from '../components/SlideFrame.vue'
import { splitColumns } from '../utils/layout'

const props = withDefaults(defineProps<{
  textRatio?: number
  divider?: boolean
  fullWidth?: boolean
  panelLayout?: 'grid' | 'three' | 'main-supporting' | 'vertical' | 'wide' | 'pair'
}>(), { textRatio: 33, divider: true, fullWidth: false, panelLayout: 'grid' })
const columns = computed(() => props.fullWidth ? 'minmax(0, 1fr)' : splitColumns(props.textRatio))
</script>

<template>
  <SlideFrame>
    <div class="nn-results">
      <div v-if="$slots.statement" class="nn-results-heading nn-prose"><slot name="statement" /></div>
      <div class="nn-results-columns" :class="{ 'has-divider': divider && !fullWidth, 'is-full-width': fullWidth }" :style="{ gridTemplateColumns: columns }">
        <div v-if="!fullWidth" class="nn-results-text nn-prose"><slot /></div>
        <section class="nn-results-figures" aria-label="Scientific figures or diagrams">
          <div class="nn-results-panels" :class="`nn-panels-${panelLayout}`"><slot name="figures" /></div>
          <slot name="caption" />
        </section>
      </div>
    </div>
  </SlideFrame>
</template>
