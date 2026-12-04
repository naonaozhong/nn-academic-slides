<script setup lang="ts">
withDefaults(defineProps<{ label?: string }>(), { label: 'Key Takeaway:' })
</script>

<template>
  <div class="nn-key-takeaway"><strong>{{ label }}</strong>{{ ' ' }}<slot /></div>
</template>
