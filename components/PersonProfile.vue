<script setup lang="ts">
import type { Person } from '../utils/acknowledgements'
import demoPortrait from '../assets/demo-portrait.svg'

withDefaults(defineProps<{ person: Person; featured?: boolean; arrangement?: 'horizontal' | 'vertical' }>(), { arrangement: 'vertical' })
</script>

<template>
  <div class="nn-person-profile" :class="[{ 'is-featured': featured }, `nn-person-${featured ? 'horizontal' : arrangement}`]">
    <img class="nn-person-portrait" :src="person.portrait || demoPortrait" :alt="person.portrait ? `Portrait of ${person.name}` : `Illustrative avatar for ${person.name}`" :style="{ objectPosition: person.objectPosition || '50% 35%' }" />
    <div class="nn-person-details">
      <strong>{{ person.name }}</strong>
      <p v-if="person.role">{{ person.role }}</p>
      <p v-if="person.contribution && person.contribution !== person.role">{{ person.contribution }}</p>
      <p v-if="person.affiliation">{{ person.affiliation }}</p>
    </div>
  </div>
</template>
