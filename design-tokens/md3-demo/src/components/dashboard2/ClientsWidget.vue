<template>
  <DashboardWidget title="Clients" icon="point_of_sale">
    <DonutChart v-if="segments" :segments="segments" center-label="Kassen" />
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

// null: nothing to show (no company, failed, or no clients at all)
const segments = computed<DonutSegment[] | null>(() => {
  const c = info.value?.clients
  if (!c || c.online + c.updatePending + c.offline === 0) return null
  return [
    {
      label: 'Online',
      value: c.online,
      color: 'var(--q-positive)',
      icon: 'check_circle'
    },
    {
      label: 'Update ausstehend',
      value: c.updatePending,
      color: 'var(--q-warning)',
      icon: 'system_update'
    },
    {
      label: 'Offline',
      value: c.offline,
      color: 'var(--q-negative)',
      icon: 'error'
    }
  ]
})
</script>
