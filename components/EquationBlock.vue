<script setup lang="ts">
defineProps<{ emphasized?: boolean; number?: string | number }>()
</script>

<template>
  <div class="nn-equation-block" :class="{ 'is-emphasized': emphasized }">
    <div class="nn-equation-content"><slot /></div>
    <span v-if="number !== undefined" class="nn-equation-number">({{ number }})</span>
  </div>
</template>
