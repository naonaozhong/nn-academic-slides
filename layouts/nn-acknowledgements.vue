<script setup lang="ts">
import { computed } from 'vue'
import { useSlideContext } from '@slidev/client'
import SlideFrame from '../components/SlideFrame.vue'
import SubsectionHeading from '../components/SubsectionHeading.vue'
import PersonProfile from '../components/PersonProfile.vue'
import type { AcknowledgementsData } from '../utils/acknowledgements'
import { splitColumns } from '../utils/layout'

const props = defineProps<{ acknowledgements?: AcknowledgementsData; teamRatio?: number }>()
const { $slidev } = useSlideContext()
const data = computed(() => props.acknowledgements ?? $slidev.configs.acknowledgements as AcknowledgementsData | undefined)
const external = computed(() => Boolean(data.value?.collaborators?.length || data.value?.funding?.length))
const columns = computed(() => external.value ? splitColumns(props.teamRatio ?? 42) : 'minmax(0, 1fr)')
</script>

<template>
  <SlideFrame :footer="false">
    <div v-if="data" class="nn-acknowledgements">
      <p v-if="data.notice" class="nn-ack-notice">{{ data.notice }}</p>
      <div class="nn-ack-columns" :class="{ 'has-external': external }" :style="{ gridTemplateColumns: columns }">
        <section class="nn-ack-team">
          <SubsectionHeading rule>{{ data.labName }}</SubsectionHeading>
          <p v-if="data.description" class="nn-lab-description">{{ data.description }}</p>
          <PersonProfile v-if="data.featured" :person="data.featured" featured />
          <div v-if="data.members?.length" class="nn-people-grid"><PersonProfile v-for="(person, index) in data.members" :key="index" :person="person" /></div>
          <slot />
        </section>
        <section v-if="external" class="nn-ack-external">
          <template v-if="data.collaborators?.length">
            <SubsectionHeading rule>Collaborators</SubsectionHeading>
            <div class="nn-institution-groups">
              <div v-for="(group, index) in data.collaborators" :key="index" class="nn-institution-group">
                <h4>{{ group.institution }}</h4>
                <div class="nn-collaborator-people"><PersonProfile v-for="(person, personIndex) in group.people" :key="personIndex" :person="person" arrangement="horizontal" /></div>
              </div>
            </div>
          </template>
          <section v-if="data.funding?.length" class="nn-funding">
            <SubsectionHeading rule>Funding</SubsectionHeading>
            <div class="nn-funding-list"><div v-for="(funder, index) in data.funding" :key="index" class="nn-funder">
              <img v-if="funder.logo" :src="funder.logo" :alt="funder.name" />
              <div><strong>{{ funder.name }}</strong><p v-if="funder.grant">{{ funder.grant }}</p></div>
            </div></div>
          </section>
        </section>
      </div>
    </div>
    <div v-else class="nn-ack-empty"><slot /></div>
  </SlideFrame>
</template>
