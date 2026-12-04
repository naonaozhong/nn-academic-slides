<script setup lang="ts">
import { computed } from 'vue'
import { useNav, useSlideContext } from '@slidev/client'
import SlideFrame from '../components/SlideFrame.vue'
import OutlineList from '../components/OutlineList.vue'
import SectionQuestion from '../components/SectionQuestion.vue'
import { resolveSections } from '../utils/sections'

const props = defineProps<{ activeSection?: string; showQuestion?: boolean; showDescription?: boolean }>()
const { $slidev } = useSlideContext()
const nav = useNav()
const sections = computed(() => resolveSections($slidev.configs, nav.slides.value))
const question = computed(() => {
  if (!props.showQuestion) return ''
  const section = sections.value.find(section => section.id === props.activeSection)
  if (!section?.question) throw new Error('nn-outline: showQuestion requires an activeSection with a configured question.')
  return section.question
})
</script>

<template>
  <SlideFrame :footer="false">
    <div class="nn-outline" :class="{ 'has-question': showQuestion, 'has-descriptions': showDescription }">
      <OutlineList :sections="sections" :active-section="activeSection" :show-description="showDescription" />
      <SectionQuestion v-if="showQuestion" :question="question" />
    </div>
  </SlideFrame>
</template>
