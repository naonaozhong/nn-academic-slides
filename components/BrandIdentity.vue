<script setup lang="ts">
import logo from '../assets/nnlab-logo.png'
withDefaults(defineProps<{ name?: string; descriptor?: string }>(), { name: 'nnLab', descriptor: 'Research Presentation' })
</script>

<template>
  <div class="nn-brand-identity">
    <img :src="logo" alt="nnLab" />
    <div><strong>{{ name }}</strong><p v-if="descriptor">{{ descriptor }}</p></div>
  </div>
</template>
