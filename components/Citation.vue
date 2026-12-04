<script setup lang="ts">
defineProps<{ href?: string }>()
</script>

<template>
  <cite class="nn-citation"><a v-if="href" :href="href" target="_blank" rel="noopener noreferrer"><slot /></a><slot v-else /></cite>
</template>
