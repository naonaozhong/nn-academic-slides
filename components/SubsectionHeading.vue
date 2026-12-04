<script setup lang="ts">
withDefaults(defineProps<{ marker?: boolean; rule?: boolean }>(), { marker: true, rule: false })
</script>

<template>
  <h3 class="nn-subsection-heading" :class="{ 'has-marker': marker && !rule, 'has-rule': rule }"><slot /></h3>
</template>
