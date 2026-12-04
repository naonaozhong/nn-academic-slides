<script setup lang="ts">
import logo from '../assets/nnlab-logo.png'

defineProps<{ title: string }>()
</script>

<template>
  <header class="nn-header">
    <h1>{{ title }}</h1>
    <img class="nn-logo" :src="logo" alt="nnLab" />
  </header>
</template>
