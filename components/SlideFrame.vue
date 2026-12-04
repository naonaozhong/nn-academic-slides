<script setup lang="ts">
import { useSlideContext } from '@slidev/client'
import SlideBackground from './SlideBackground.vue'
import SlideHeader from './SlideHeader.vue'
import SlideFooter from './SlideFooter.vue'

const { $frontmatter } = useSlideContext()
withDefaults(defineProps<{ footer?: boolean }>(), { footer: true })
</script>

<template>
  <article class="nn-slide" :class="{ 'nn-no-footer': !footer }">
    <SlideBackground />
    <SlideHeader :title="$frontmatter.title ?? ''" />
    <main class="nn-content"><slot /></main>
    <SlideFooter v-if="footer" />
  </article>
</template>
