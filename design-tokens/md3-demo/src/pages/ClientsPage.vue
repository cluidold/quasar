<template>
  <FullHeightPage>
    <PaneSplitter storage-key="clients" :initial="34" :limits="[20, 70]">
      <template #before>
        <DetailPane :title="`Kassen (${filtered.length})`">
          <template #actions>
            <q-btn flat round icon="refresh" aria-label="Aktualisieren" />
          </template>
          <template #toolbar>
            <q-input
              v-model="search"
              outlined
              dense
              clearable
              placeholder="Kasse, Filiale oder IP suchen"
              aria-label="Kassen durchsuchen"
            >
              <template #prepend><q-icon name="search" /></template>
            </q-input>
            <div class="row q-gutter-xs q-mt-sm">
              <q-chip
                v-for="f in STATUS_FILTERS"
                :key="f.value"
                v-model:selected="f.selected.value"
                clickable
                :icon="f.icon"
                :label="f.label"
              />
            </div>
          </template>

          <q-list>
            <q-item
              v-for="c in filtered"
              :key="c.id"
              clickable
              :active="c.id === selectedId"
              @click="selectedId = c.id"
            >
              <q-item-section avatar>
                <q-icon
                  :name="STATUS[c.status].icon"
                  :color="STATUS[c.status].color"
                />
              </q-item-section>
              <q-item-section>
                <q-item-label>{{ c.store }} · {{ c.name }}</q-item-label>
                <q-item-label caption>{{ c.id }} · {{ c.ip }}</q-item-label>
              </q-item-section>
              <q-item-section side class="text-body-small">{{
                c.lastSeen
              }}</q-item-section>
            </q-item>
            <q-item v-if="filtered.length === 0">
              <q-item-section class="text-on-surface-variant"
                >Keine Kasse gefunden</q-item-section
              >
            </q-item>
          </q-list>
        </DetailPane>
      </template>

      <template #after>
        <DetailPane
          v-if="selected"
          :title="`${selected.store} · ${selected.name}`"
        >
          <template #actions>
            <q-chip
              :icon="STATUS[selected.status].icon"
              :label="STATUS[selected.status].label"
            />
            <q-btn class="md3-tonal" icon="restart_alt" label="Neustart" />
            <q-btn flat round icon="more_vert" aria-label="Weitere Aktionen" />
          </template>
          <template #toolbar>
            <q-tabs v-model="tab" align="left" inline-label no-caps>
              <q-tab name="overview" icon="info" label="Übersicht" />
              <q-tab name="events" icon="history" label="Ereignisse" />
              <q-tab name="software" icon="inventory_2" label="Software" />
            </q-tabs>
          </template>

          <q-tab-panels v-model="tab" animated class="bg-transparent">
            <q-tab-panel name="overview">
              <div class="clients__facts">
                <div v-for="f in facts" :key="f.label">
                  <div class="text-label-medium text-on-surface-variant">{{
                    f.label
                  }}</div>
                  <div class="text-body-large">{{ f.value }}</div>
                </div>
              </div>
              <div class="text-title-small q-mt-lg q-mb-sm">Hardware</div>
              <q-list bordered class="rounded-borders">
                <q-item v-for="h in HARDWARE" :key="h.label">
                  <q-item-section avatar
                    ><q-icon :name="h.icon"
                  /></q-item-section>
                  <q-item-section>
                    <q-item-label>{{ h.label }}</q-item-label>
                    <q-item-label caption>{{ h.model }}</q-item-label>
                  </q-item-section>
                  <q-item-section side>
                    <q-icon
                      :name="STATUS[h.status].icon"
                      :color="STATUS[h.status].color"
                    />
                  </q-item-section>
                </q-item>
              </q-list>
            </q-tab-panel>

            <q-tab-panel name="events">
              <q-timeline>
                <q-timeline-entry
                  v-for="e in events"
                  :key="e.id"
                  :title="e.title"
                  :subtitle="e.time"
                  :icon="
                    e.severity === 'error'
                      ? 'error'
                      : e.severity === 'warning'
                        ? 'warning'
                        : 'info'
                  "
                  :color="e.severity === 'error' ? 'negative' : e.severity"
                >
                  {{ e.source }}
                </q-timeline-entry>
              </q-timeline>
            </q-tab-panel>

            <q-tab-panel name="software">
              <q-markup-table flat bordered>
                <thead>
                  <tr>
                    <th class="text-left">Paket</th>
                    <th class="text-left">Version</th>
                    <th class="text-left">Installiert</th>
                  </tr>
                </thead>
                <tbody>
                  <tr v-for="p in packages" :key="p.name">
                    <td>{{ p.name }}</td>
                    <td>{{ p.version }}</td>
                    <td>{{ p.date }}</td>
                  </tr>
                </tbody>
              </q-markup-table>
            </q-tab-panel>
          </q-tab-panels>
        </DetailPane>
      </template>
    </PaneSplitter>
  </FullHeightPage>
</template>

<script setup lang="ts">
import { computed, ref } from 'vue'

import DetailPane from '@/components/DetailPane.vue'
import FullHeightPage from '@/components/FullHeightPage.vue'
import PaneSplitter from '@/components/PaneSplitter.vue'
import { clients, events } from '@/data/demo'
import type { ClientStatus } from '@/data/demo'

const STATUS: Record<
  ClientStatus,
  { icon: string; color: string; label: string }
> = {
  online: { icon: 'check_circle', color: 'positive', label: 'Online' },
  warning: { icon: 'warning', color: 'warning', label: 'Warnung' },
  offline: { icon: 'error', color: 'negative', label: 'Offline' }
}

const STATUS_FILTERS = (Object.keys(STATUS) as ClientStatus[]).map(value => ({
  value,
  label: STATUS[value].label,
  icon: STATUS[value].icon,
  selected: ref(true)
}))

const HARDWARE: {
  label: string
  model: string
  icon: string
  status: ClientStatus
}[] = [
  {
    label: 'Bondrucker',
    model: 'Epson TM-m30III',
    icon: 'print',
    status: 'warning'
  },
  {
    label: 'Zahlungsterminal',
    model: 'Ingenico Lane/3000',
    icon: 'credit_card',
    status: 'online'
  },
  { label: 'Kundendisplay', model: '10" Touch', icon: 'tv', status: 'online' },
  {
    label: 'Scanner',
    model: 'Datalogic Magellan',
    icon: 'qr_code_scanner',
    status: 'online'
  },
  { label: 'Waage', model: 'Bizerba', icon: 'scale', status: 'online' }
]

const search = ref<string | null>('')
const tab = ref('overview')
const selectedId = ref(clients[0]?.id ?? '')

const filtered = computed(() => {
  const q = (search.value ?? '').trim().toLowerCase()
  const statuses = new Set(
    STATUS_FILTERS.filter(f => f.selected.value).map(f => f.value)
  )
  return clients.filter(
    c =>
      statuses.has(c.status) &&
      (q === '' ||
        [c.name, c.store, c.id, c.ip].some(v => v.toLowerCase().includes(q)))
  )
})

const selected = computed(() => clients.find(c => c.id === selectedId.value))

const facts = computed(() => {
  const c = selected.value
  if (c === undefined) return []
  return [
    { label: 'Kassen-ID', value: c.id },
    { label: 'Filiale', value: c.store },
    { label: 'Land', value: c.country },
    { label: 'IP-Adresse', value: c.ip },
    { label: 'Software', value: c.version },
    { label: 'Zuletzt gesehen', value: c.lastSeen },
    { label: 'Bons heute', value: c.receiptsToday.toLocaleString('de-AT') },
    { label: 'Betriebssystem', value: 'Windows 11 IoT' }
  ]
})

const packages = computed(() =>
  [
    'POS Core',
    'Payment Bridge',
    'Printer Service',
    'Selfcheckout UI',
    'Sync Agent',
    'Monitoring'
  ].map((name, i) => ({
    name,
    version:
      i === 0 ? (selected.value?.version ?? '') : `2.${i}.${(i * 3) % 7}`,
    date: `${10 + i}.11.2026`
  }))
)
</script>

<style lang="scss">
.clients__facts {
  display: grid;
  grid-template-columns: repeat(auto-fill, minmax(180px, 1fr));
  gap: 16px 24px;
}
</style>
