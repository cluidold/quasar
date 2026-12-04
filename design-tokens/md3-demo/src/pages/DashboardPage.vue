<template>
  <q-page class="dashboard q-pa-md">
    <div class="dashboard__head row items-end q-mb-md">
      <div class="col">
        <div class="text-headline-small">Guten Morgen</div>
        <div class="text-body-medium text-on-surface-variant">
          Überblick über {{ stores }} Filialen und {{ clients.length }} Kassen
        </div>
      </div>
      <q-btn class="md3-tonal" icon="refresh" label="Aktualisieren" />
    </div>

    <div class="dashboard__grid">
      <!-- KPI tiles: a number is the answer, no chart needed -->
      <q-card
        v-for="kpi in kpis"
        :key="kpi.label"
        flat
        class="md3-filled dashboard__kpi"
      >
        <q-card-section>
          <div class="row items-center no-wrap q-mb-sm">
            <q-icon :name="kpi.icon" size="20px" class="text-primary q-mr-sm" />
            <span class="text-label-large text-on-surface-variant">{{
              kpi.label
            }}</span>
          </div>
          <div class="text-display-small">{{ kpi.value }}</div>
          <div
            class="row items-center q-mt-xs text-body-small text-on-surface-variant"
          >
            <q-icon :name="kpi.trendIcon" size="16px" class="q-mr-xs" />
            {{ kpi.trend }}
          </div>
        </q-card-section>
      </q-card>

      <DashboardWidget title="Clients" icon="point_of_sale" class="span-4">
        <DonutChart :segments="clientSegments" center-label="Kassen" />
      </DashboardWidget>

      <DashboardWidget
        title="Benachrichtigungen (7 Tage)"
        icon="notifications"
        class="span-4"
      >
        <DonutChart :segments="eventSegments" center-label="Meldungen" />
      </DashboardWidget>

      <DashboardWidget
        title="Software-Rollout 4.0.1"
        icon="system_update"
        class="span-4"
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
        title="Bons pro Tag (letzte 7 Tage)"
        icon="receipt_long"
        class="span-8"
      >
        <BarChart :data="receiptsPerDay" unit="Bons" />
      </DashboardWidget>

      <DashboardWidget
        title="Letzte Ereignisse"
        icon="history"
        class="span-4 dashboard__events"
      >
        <q-list class="dashboard__event-list">
          <q-item v-for="e in events" :key="e.id" dense class="q-px-none">
            <q-item-section avatar>
              <q-icon
                :name="SEVERITY[e.severity].icon"
                :color="SEVERITY[e.severity].color"
              />
            </q-item-section>
            <q-item-section>
              <q-item-label class="ellipsis">{{ e.title }}</q-item-label>
              <q-item-label caption class="ellipsis">{{
                e.source
              }}</q-item-label>
            </q-item-section>
            <q-item-section side top class="text-body-small">{{
              e.time
            }}</q-item-section>
          </q-item>
        </q-list>
      </DashboardWidget>
    </div>
  </q-page>
</template>

<script setup lang="ts">
import { computed } from 'vue'

import BarChart from '@/components/BarChart.vue'
import DashboardWidget from '@/components/DashboardWidget.vue'
import DonutChart from '@/components/DonutChart.vue'
import type { DonutSegment } from '@/components/DonutChart.vue'
import { clients, events, receiptsPerDay, rollout } from '@/data/demo'
import type { ClientStatus, EventEntry } from '@/data/demo'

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
const kpis = [
  {
    label: 'Filialen',
    value: stores,
    icon: 'store',
    trend: '+1 seit letztem Monat',
    trendIcon: 'trending_up'
  },
  {
    label: 'Kassen online',
    value: `${count('online')} / ${clients.length}`,
    icon: 'point_of_sale',
    trend: `${count('offline')} offline`,
    trendIcon: 'error_outline'
  },
  {
    label: 'Bons heute',
    value: receiptsToday.toLocaleString('de-AT'),
    icon: 'receipt_long',
    trend: '+4,2 % zum Vortag',
    trendIcon: 'trending_up'
  },
  {
    label: 'Offene Meldungen',
    value: 6,
    icon: 'notifications_active',
    trend: '2 kritisch',
    trendIcon: 'priority_high'
  }
]
</script>

<style lang="scss">
.dashboard__grid {
  display: grid;
  grid-template-columns: repeat(12, minmax(0, 1fr));
  gap: 16px;
}
.dashboard__kpi {
  grid-column: span 3;
}
.dashboard__grid > .span-4 {
  grid-column: span 4;
}
.dashboard__grid > .span-8 {
  grid-column: span 8;
}
// the event list is as high as the chart next to it and scrolls
.dashboard__events .dashboard-widget__body {
  position: relative;
  min-height: 220px;
}
.dashboard__event-list {
  position: absolute;
  inset: 0 16px 16px;
  overflow: auto;
}

@media (max-width: 1279.98px) {
  .dashboard__kpi,
  .dashboard__grid > .span-4 {
    grid-column: span 6;
  }
  .dashboard__grid > .span-8 {
    grid-column: span 12;
  }
}
@media (max-width: 767.98px) {
  .dashboard__grid {
    gap: 12px;
  }
  .dashboard__grid > .span-4,
  .dashboard__grid > .span-8 {
    grid-column: span 12;
  }
}
</style>
