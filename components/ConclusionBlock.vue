<script setup lang="ts">
withDefaults(defineProps<{ label?: string }>(), { label: 'Conclusion' })
</script>

<template>
  <div class="nn-conclusion-block"><strong>{{ label }}</strong><div><slot /></div></div>
</template>
