<template>
  <!-- one dashboard widget by id; used by the grid and the stacked layout -->
  <DashboardWidget
    v-if="kpi"
    :title="kpi.label"
    :icon="kpi.icon"
    :editing="editing"
    filled
    class="dashboard-kpi"
  >
    <div class="text-display-small">{{ kpi.value }}</div>
    <div
      class="row items-center q-mt-xs text-body-small text-on-surface-variant"
    >
      <q-icon :name="kpi.trendIcon" size="16px" class="q-mr-xs" />
      {{ kpi.trend }}
    </div>
  </DashboardWidget>

  <DashboardWidget
    v-else-if="id === 'clients'"
    title="Clients"
    icon="point_of_sale"
    :editing="editing"
  >
    <DonutChart :segments="clientSegments" center-label="Kassen" />
  </DashboardWidget>

  <DashboardWidget
    v-else-if="id === 'notifications'"
    title="Benachrichtigungen (7 Tage)"
    icon="notifications"
    :editing="editing"
  >
    <DonutChart :segments="eventSegments" center-label="Meldungen" />
  </DashboardWidget>

  <DashboardWidget
    v-else-if="id === 'rollout'"
    title="Software-Rollout 4.0.1"
    icon="system_update"
    :editing="editing"
  >
    <div v-for="r in rollout" :key="r.label" class="q-mb-md">
      <div class="row text-body-medium q-mb-xs">
        <span class="col">{{ r.label }}</span>
        <span class="text-label-large">{{ r.done }} / {{ r.total }}</span>
      </div>
      <q-linear-progress
        :value="r.done / r.total"
        :color="r.done === r.total ? 'positive' : 'primary'"
        rounded
        size="6px"
        :aria-label="`${r.label}: ${r.done} von ${r.total}`"
      />
    </div>
  </DashboardWidget>

  <DashboardWidget
    v-else-if="id === 'receipts'"
    title="Bons pro Tag (letzte 7 Tage)"
    icon="receipt_long"
    :editing="editing"
  >
    <BarChart :data="receiptsPerDay" unit="Bons" />
  </DashboardWidget>

  <DashboardWidget
    v-else-if="id === 'events'"
    title="Letzte Ereignisse"
    icon="history"
    :editing="editing"
  >
    <q-list>
      <q-item v-for="e in events" :key="e.id" dense class="q-px-none">
        <q-item-section avatar>
          <q-icon
            :name="SEVERITY[e.severity].icon"
            :color="SEVERITY[e.severity].color"
          />
        </q-item-section>
        <q-item-section>
          <q-item-label class="ellipsis">{{ e.title }}</q-item-label>
          <q-item-label caption class="ellipsis">{{ e.source }}</q-item-label>
        </q-item-section>
        <q-item-section side top class="text-body-small">{{
          e.time
        }}</q-item-section>
      </q-item>
    </q-list>
  </DashboardWidget>
</template>

<script setup lang="ts">
import { computed } from 'vue'

import BarChart from '@/components/BarChart.vue'
import DashboardWidget from '@/components/DashboardWidget.vue'
import DonutChart from '@/components/DonutChart.vue'
import type { DonutSegment } from '@/components/DonutChart.vue'
import { clients, events, receiptsPerDay, rollout } from '@/data/demo'
import type { ClientStatus, EventEntry } from '@/data/demo'

const props = defineProps<{
  id: string
  editing?: boolean
}>()

interface Kpi {
  label: string
  value: string | number
  icon: string
  trend: string
  trendIcon: string
}

// status colors are reserved for states and always come with icon + label
const SEVERITY: Record<
  EventEntry['severity'],
  { icon: string; color: string }
> = {
  info: { icon: 'info', color: 'info' },
  warning: { icon: 'warning', color: 'warning' },
  error: { icon: 'error', color: 'negative' }
}

const stores = new Set(clients.map(c => c.store)).size
const count = (status: ClientStatus) =>
  clients.filter(c => c.status === status).length

const clientSegments = computed<DonutSegment[]>(() => [
  {
    label: 'Online',
    value: count('online'),
    color: 'var(--q-positive)',
    icon: 'check_circle'
  },
  {
    label: 'Warnung',
    value: count('warning'),
    color: 'var(--q-warning)',
    icon: 'warning'
  },
  {
    label: 'Offline',
    value: count('offline'),
    color: 'var(--q-negative)',
    icon: 'error'
  }
])

const eventSegments: DonutSegment[] = [
  { label: 'Info', value: 42, color: 'var(--q-info)', icon: 'info' },
  { label: 'Warnung', value: 17, color: 'var(--q-warning)', icon: 'warning' },
  { label: 'Fehler', value: 6, color: 'var(--q-negative)', icon: 'error' }
]

const receiptsToday = clients.reduce((s, c) => s + c.receiptsToday, 0)
const kpis: Record<string, Kpi> = {
  'kpi-stores': {
    label: 'Filialen',
    value: stores,
    icon: 'store',
    trend: '+1 seit letztem Monat',
    trendIcon: 'trending_up'
  },
  'kpi-online': {
    label: 'Kassen online',
    value: `${count('online')} / ${clients.length}`,
    icon: 'point_of_sale',
    trend: `${count('offline')} offline`,
    trendIcon: 'error_outline'
  },
  'kpi-receipts': {
    label: 'Bons heute',
    value: receiptsToday.toLocaleString('de-AT'),
    icon: 'receipt_long',
    trend: '+4,2 % zum Vortag',
    trendIcon: 'trending_up'
  },
  'kpi-alerts': {
    label: 'Offene Meldungen',
    value: 6,
    icon: 'notifications_active',
    trend: '2 kritisch',
    trendIcon: 'priority_high'
  }
}

const kpi = computed(() => kpis[props.id])
</script>

<style lang="scss">
// KPI tiles: 3 grid rows (128px); body without top padding so the number
// and the trend line fit without a scrollbar
.dashboard-kpi .dashboard-widget__body {
  padding-top: 0;
  padding-bottom: 10px;
  overflow: hidden;
}
</style>
