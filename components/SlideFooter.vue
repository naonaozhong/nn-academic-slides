<script setup lang="ts">
import { pathPrefix, useNav, useSlideContext } from '@slidev/client'
import { computed } from 'vue'
import { resolveSections } from '../utils/sections'

const nav = useNav()
const { $slidev, $frontmatter, $page } = useSlideContext()
const sections = computed(() => resolveSections($slidev.configs, nav.slides.value))
</script>

<template>
  <footer class="nn-footer">
    <nav class="nn-navigation" aria-label="Presentation sections">
      <span v-for="(section, index) in sections" :key="section.id" class="nn-nav-entry">
        <span v-if="index" aria-hidden="true">·</span>
        <a v-if="section.page" :href="`${pathPrefix}${section.page}`" :data-label="section.label"
          :class="{ 'is-active': $frontmatter.section === section.id }"
          :aria-current="$frontmatter.section === section.id ? 'location' : undefined"
          @click.prevent.stop="nav.go(section.page)">{{ section.label }}</a>
        <span v-else class="nn-nav-label" :data-label="section.label">{{ section.label }}</span>
      </span>
    </nav>
    <span class="nn-page-number" aria-label="Slide number">{{ String($page).padStart(2, '0') }}</span>
  </footer>
</template>
