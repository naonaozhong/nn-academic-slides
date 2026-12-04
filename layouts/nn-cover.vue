<script setup lang="ts">
import BrandIdentity from '../components/BrandIdentity.vue'
import PresenterInfo from '../components/PresenterInfo.vue'
import HeroVisual from '../components/HeroVisual.vue'
import SlideBackground from '../components/SlideBackground.vue'
import type { SourceKind } from '../utils/provenance'

defineProps<{
  titleLines?: string[]
  title?: string
  researchIdentity?: string
  subtitle?: string
  brandName?: string
  brandDescriptor?: string
  presenter?: string
  affiliation?: string
  event?: string
  date?: string
  email?: string
  advisor?: string
  collaborators?: string
  hero?: string
  heroAlt?: string
  heroSource?: string
  heroKind?: SourceKind
  frontmatter?: { title?: string }
}>()
</script>

<template>
  <article class="nn-cover">
    <SlideBackground />
    <BrandIdentity :name="brandName" :descriptor="brandDescriptor" />
    <div class="nn-cover-title-area">
      <p v-if="researchIdentity" class="nn-research-identity">{{ researchIdentity }}</p>
      <h1 class="nn-cover-title"><template v-if="titleLines?.length"><span v-for="(line, index) in titleLines" :key="index">{{ line }}</span></template><template v-else>{{ title ?? frontmatter?.title }}</template></h1>
      <div class="nn-cover-title-rule" />
      <p v-if="subtitle" class="nn-cover-subtitle">{{ subtitle }}</p>
      <slot />
    </div>
    <PresenterInfo :name="presenter" :affiliation="affiliation" :event="event" :date="date" :email="email" :advisor="advisor" :collaborators="collaborators" />
    <HeroVisual v-if="hero || $slots.hero" :src="hero" :alt="heroAlt" :source="heroSource" :kind="heroKind"><template v-if="$slots.hero"><slot name="hero" /></template></HeroVisual>
  </article>
</template>
