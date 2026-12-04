<script setup lang="ts">
interface Reference { id: string; authors: string; year: number; title: string; journal: string; details: string; href: string }
defineProps<{ references: Reference[] }>()
</script>

<template>
  <ol class="nn-reference-list">
    <li v-for="(reference, index) in references" :key="reference.id">
      <span class="nn-reference-number">[{{ index + 1 }}]</span>
      <div><span>{{ reference.authors }} ({{ reference.year }}).</span><br />
        <a :href="reference.href" target="_blank" rel="noopener noreferrer">{{ reference.title }}</a><br />
        <em>{{ reference.journal }}</em><span>, {{ reference.details }}.</span>
      </div>
    </li>
  </ol>
</template>
