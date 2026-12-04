<script setup lang="ts">
import { computed } from 'vue'

const props = defineProps<{
  name?: string
  affiliation?: string
  event?: string
  date?: string
  email?: string
  advisor?: string
  collaborators?: string
}>()
const metadata = computed(() => [props.event, props.date, props.email].filter(Boolean))
</script>

<template>
  <div class="nn-presenter-info nn-metadata-vertical">
    <strong v-if="name" class="nn-presenter-name">{{ name }}</strong>
    <p v-if="affiliation" class="nn-presenter-affiliation">{{ affiliation }}</p>
    <p v-if="advisor" class="nn-presenter-extra">Advisor: {{ advisor }}</p>
    <p v-if="collaborators" class="nn-presenter-extra">Collaborators: {{ collaborators }}</p>
    <div v-if="metadata.length" class="nn-presenter-metadata">
      <span v-for="item in metadata" :key="item">{{ item }}</span>
    </div>
  </div>
</template>
