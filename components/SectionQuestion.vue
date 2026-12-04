<script setup lang="ts">
defineProps<{ question: string }>()
</script>

<template>
  <div class="nn-section-question">
    <span class="nn-question-label">Core Question</span>
    <p>{{ question }}</p>
  </div>
</template>
