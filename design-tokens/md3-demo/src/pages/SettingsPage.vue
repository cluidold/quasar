<template>
  <!-- one tab per topic; the tab is part of the URL (/einstellungen/suche) -->
  <FullHeightPage class="settings-page">
    <q-tabs
      align="left"
      inline-label
      no-caps
      outside-arrows
      mobile-arrows
      class="settings-page__tabs"
    >
      <q-route-tab
        v-for="t in TABS"
        :key="t.name"
        :name="t.name"
        :icon="t.icon"
        :label="t.label"
        :to="`/einstellungen/${t.name}`"
        exact
        replace
        :data-settings-tab="t.name"
      />
    </q-tabs>
    <!-- fills the rest of the page; its columns scroll on their own -->
    <component :is="current.component" />
  </FullHeightPage>
</template>

<script setup lang="ts">
import { computed } from 'vue'
import { useRoute } from 'vue-router'

import FullHeightPage from '@/components/FullHeightPage.vue'
import AppearanceSettings from '@/components/settings/AppearanceSettings.vue'
import GeneralSettings from '@/components/settings/GeneralSettings.vue'
import SearchSettings from '@/components/settings/SearchSettings.vue'

const TABS = [
  {
    name: 'allgemein',
    label: 'Allgemein',
    icon: 'tune',
    component: GeneralSettings
  },
  {
    name: 'suche',
    label: 'Suche',
    icon: 'search',
    component: SearchSettings
  },
  {
    name: 'darstellung',
    label: 'Darstellung',
    icon: 'palette',
    component: AppearanceSettings
  }
]

const route = useRoute()
const current = computed(
  () => TABS.find(t => t.name === route.params.tab) ?? TABS[0]!
)
</script>

<style lang="scss">
.settings-page {
  gap: 8px;
}
.settings-page__tabs {
  flex: none;
  border-bottom: 1px solid
    var(--md-sys-color-outline-variant, rgba(0, 0, 0, 0.12));
}
</style>
