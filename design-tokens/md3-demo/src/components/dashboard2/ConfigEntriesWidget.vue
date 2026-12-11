<template>
  <DashboardWidget title="Letzte Konfigurationsänderungen" icon="tune">
    <q-list v-if="entries.length > 0">
      <q-item v-for="e in entries" :key="e.id" dense class="q-px-none">
        <q-item-section>
          <q-item-label class="ellipsis">{{ e.name }}</q-item-label>
          <q-item-label caption class="ellipsis"
            >{{ e.value }} · {{ e.changedBy }}</q-item-label
          >
        </q-item-section>
        <q-item-section side top class="text-body-small">{{
          e.changedAt
        }}</q-item-section>
      </q-item>
    </q-list>
    <div
      v-else-if="!dataLoading"
      class="full-height flex flex-center text-on-surface-variant"
    >
      Keine Änderungen vorhanden
    </div>
    <q-inner-loading :showing="dataLoading">
      <q-spinner color="primary" size="40px" />
    </q-inner-loading>
  </DashboardWidget>
</template>

<script setup lang="ts">
import { computed } from 'vue'

import DashboardWidget from '@/components/DashboardWidget.vue'
import { useDashboardData } from '@/composables/useDashboardData'

const { info, dataLoading } = useDashboardData()
const entries = computed(() => info.value?.configEntries ?? [])
</script>
