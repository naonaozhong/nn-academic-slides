<script setup lang="ts">
import SlideFrame from '../components/SlideFrame.vue'
import SubsectionHeading from '../components/SubsectionHeading.vue'
withDefaults(defineProps<{ referencesTitle?: string; summaryTitle?: string }>(), { referencesTitle: 'Key References', summaryTitle: 'Take-Home Summary' })
</script>

<template>
  <SlideFrame :footer="false">
    <div class="nn-closing">
      <section class="nn-closing-references"><SubsectionHeading rule>{{ referencesTitle }}</SubsectionHeading><slot name="references" /></section>
      <section class="nn-closing-summary"><SubsectionHeading rule>{{ summaryTitle }}</SubsectionHeading><div class="nn-closing-diagram"><slot /></div><slot name="conclusion" /></section>
    </div>
  </SlideFrame>
</template>
