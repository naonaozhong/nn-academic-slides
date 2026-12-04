<script setup lang="ts">
import { useNav, pathPrefix } from '@slidev/client'
import type { resolveSections } from '../utils/sections'

defineProps<{ sections: ReturnType<typeof resolveSections>; activeSection?: string; showDescription?: boolean }>()
const nav = useNav()
</script>

<template>
  <ol class="nn-outline-list" :style="{ '--nn-outline-count': sections.length }">
    <li v-for="section in sections" :key="section.id" :class="{ 'is-active': activeSection === section.id, 'is-muted': activeSection && activeSection !== section.id }" :data-section="section.id">
      <span class="nn-outline-number">{{ String(section.number).padStart(2, '0') }}</span>
      <div>
        <a v-if="section.page" :href="`${pathPrefix}${section.page}`" class="nn-outline-title" :aria-current="activeSection === section.id ? 'location' : undefined" @click.prevent.stop="nav.go(section.page)">{{ section.title }}</a>
        <span v-else class="nn-outline-title">{{ section.title }}</span>
        <p v-if="showDescription && section.description" class="nn-outline-description">{{ section.description }}</p>
      </div>
    </li>
  </ol>
</template>
