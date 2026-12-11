<template>
  <DashboardWidget :title="title" icon="notifications">
    <DonutChart v-if="segments" :segments="segments" center-label="Meldungen" />
    <div
      v-else-if="!dataLoading"
      class="full-height flex flex-center text-on-surface-variant"
    >
      Keine Daten vorhanden
    </div>
    <q-inner-loading :showing="dataLoading">
      <q-spinner color="primary" size="40px" />
    </q-inner-loading>
  </DashboardWidget>
</template>

<script setup lang="ts">
import { computed } from 'vue'

import DashboardWidget from '@/components/DashboardWidget.vue'
import DonutChart from '@/components/DonutChart.vue'
import type { DonutSegment } from '@/components/DonutChart.vue'
import { useDashboardData } from '@/composables/useDashboardData'

const { info, dataLoading } = useDashboardData()

const title = computed(
  () => `Benachrichtigungen: Kasse (${info.value?.events.days ?? 7} Tage)`
)

const segments = computed<DonutSegment[] | null>(() => {
  const e = info.value?.events
  if (!e || e.info + e.warning + e.error === 0) return null
  return [
    { label: 'Info', value: e.info, color: 'var(--q-info)', icon: 'info' },
    {
      label: 'Warnung',
      value: e.warning,
      color: 'var(--q-warning)',
      icon: 'warning'
    },
    {
      label: 'Fehler',
      value: e.error,
      color: 'var(--q-negative)',
      icon: 'error'
    }
  ]
})
</script>
