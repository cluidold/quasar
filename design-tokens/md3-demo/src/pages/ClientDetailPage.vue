<template>
  <FullHeightPage>
    <q-card
      v-if="client"
      flat
      bordered
      class="client-detail col column no-wrap"
    >
      <!-- fixed header: back to the list, title, position in the list -->
      <div class="client-detail__header row items-center no-wrap">
        <q-btn
          flat
          round
          icon="arrow_back"
          aria-label="Zurück zur Liste"
          :to="listPath"
        />
        <div class="col q-ml-sm" style="min-width: 0">
          <div class="text-title-large ellipsis"
            >{{ client.store }} · {{ client.name }}</div
          >
          <div class="text-body-medium text-on-surface-variant ellipsis">
            {{ client.id }} · {{ client.ip }}
          </div>
        </div>
        <q-chip
          :icon="CLIENT_STATUS[client.status].icon"
          :label="CLIENT_STATUS[client.status].label"
          class="gt-xs"
        />
        <span class="text-body-small text-on-surface-variant q-mx-sm gt-xs">
          {{ index + 1 }} / {{ list.length }}
        </span>
        <q-btn
          flat
          round
          icon="chevron_left"
          aria-label="Vorherige Kasse"
          :disable="index === 0"
          :to="neighbour(-1)"
        />
        <q-btn
          flat
          round
          icon="chevron_right"
          aria-label="Nächste Kasse"
          :disable="index === list.length - 1"
          :to="neighbour(1)"
        />
      </div>

      <q-tabs
        v-model="tab"
        align="left"
        no-caps
        inline-label
        class="client-detail__tabs"
      >
        <q-tab name="general" icon="info" label="Allgemein" />
        <q-tab name="history" icon="history" label="History" />
      </q-tabs>

      <q-tab-panels
        v-model="tab"
        animated
        keep-alive
        class="client-detail__panels col"
      >
        <!-- Allgemein: facts and tags fixed, the two file lists share the rest -->
        <q-tab-panel name="general" class="client-detail__panel">
          <div class="client-detail__facts">
            <div v-for="f in facts" :key="f.label">
              <div class="text-label-medium text-on-surface-variant">{{
                f.label
              }}</div>
              <div class="text-body-large ellipsis">{{ f.value }}</div>
            </div>
          </div>
          <div class="row q-col-gutter-md q-mt-xs">
            <div class="col-12 col-md-6">
              <q-select
                v-model="tags"
                label="Tags"
                outlined
                dense
                multiple
                use-chips
                use-input
                new-value-mode="add-unique"
                :options="TAG_OPTIONS"
                clearable
              />
            </div>
            <div class="col-12 col-md-6">
              <q-select
                :model-value="structureTags"
                label="Strukturtags (geerbt)"
                outlined
                dense
                multiple
                use-chips
                readonly
                :options="structureTags"
              />
            </div>
          </div>

          <PaneSplitter
            storage-key="client-detail-files"
            :initial="40"
            :limits="[20, 80]"
            class="q-mt-md"
          >
            <template #before>
              <DetailPane title="Logfiles">
                <template #actions>
                  <q-btn
                    flat
                    round
                    icon="cloud_upload"
                    aria-label="Logfiles anfordern"
                    @click="logfileDialog = true"
                  />
                  <q-btn
                    flat
                    round
                    icon="download"
                    aria-label="Alle herunterladen"
                    disable
                  />
                </template>
                <div
                  class="client-detail__empty column items-center justify-center text-on-surface-variant"
                >
                  <q-icon name="folder_off" size="40px" />
                  <div class="text-body-medium q-mt-sm"
                    >Keine Dateien vorhanden</div
                  >
                  <q-btn
                    flat
                    color="primary"
                    icon="cloud_upload"
                    label="Logfiles anfordern"
                    class="q-mt-sm"
                    data-request-logfiles
                    @click="logfileDialog = true"
                  />
                </div>
              </DetailPane>
            </template>
            <template #after>
              <DetailPane :title="`Konfigurationsdateien (${files.length})`">
                <template #actions>
                  <q-btn
                    flat
                    round
                    icon="download"
                    :aria-label="`${selectedFiles.length} Dateien herunterladen`"
                    :disable="selectedFiles.length === 0"
                  />
                </template>
                <q-list dense>
                  <q-item
                    v-for="f in files"
                    :key="f.name"
                    tag="label"
                    clickable
                  >
                    <q-item-section side>
                      <q-checkbox v-model="selectedFiles" :val="f.name" dense />
                    </q-item-section>
                    <q-item-section>
                      <q-item-label class="ellipsis">{{ f.name }}</q-item-label>
                    </q-item-section>
                    <q-item-section side class="text-body-small">{{
                      f.size
                    }}</q-item-section>
                    <q-item-section side>
                      <div class="row no-wrap">
                        <q-btn
                          flat
                          round
                          dense
                          icon="visibility"
                          :aria-label="`${f.name} anzeigen`"
                        />
                        <q-btn
                          flat
                          round
                          dense
                          icon="download"
                          :aria-label="`${f.name} herunterladen`"
                        />
                      </div>
                    </q-item-section>
                  </q-item>
                </q-list>
              </DetailPane>
            </template>
          </PaneSplitter>
        </q-tab-panel>

        <!-- History: the table fills the panel, only its body scrolls -->
        <q-tab-panel name="history" class="client-detail__panel">
          <div class="row items-center q-mb-sm q-gutter-sm">
            <q-btn class="md3-tonal" icon="file_download" label="Export" />
            <q-space />
            <q-select
              v-model="historyType"
              :options="historyTypes"
              label="Typ"
              outlined
              dense
              emit-value
              map-options
              class="client-detail__filter"
            />
          </div>
          <q-table
            :rows="historyRows"
            :columns="historyColumns"
            row-key="id"
            flat
            bordered
            virtual-scroll
            :rows-per-page-options="[0]"
            class="client-detail__history sticky-header-table"
          >
            <template #body-cell-status="props">
              <q-td :props="props">
                <span class="client-detail__status">
                  <q-icon
                    v-for="s in statusIcons(props.row)"
                    :key="s.label"
                    :name="s.icon"
                    :color="s.color"
                    size="20px"
                    :aria-label="s.label"
                    role="img"
                  >
                    <q-tooltip>{{ s.label }}</q-tooltip>
                  </q-icon>
                </span>
              </q-td>
            </template>
            <template #body-cell-actions="props">
              <q-td :props="props" auto-width>
                <q-btn
                  flat
                  round
                  dense
                  icon="cloud_download"
                  :aria-label="`${props.row.type} herunterladen`"
                />
              </q-td>
            </template>
          </q-table>
        </q-tab-panel>
      </q-tab-panels>

      <!-- fixed footer: list navigation and form actions -->
      <div class="client-detail__footer row items-center no-wrap">
        <span v-if="dirty" class="text-body-small text-on-surface-variant"
          >Ungespeicherte Änderungen</span
        >
        <q-space />
        <q-btn outline color="primary" label="Zurück" :to="listPath" />
        <q-btn
          color="primary"
          label="Speichern"
          :disable="!dirty"
          @click="save"
        />
      </div>
    </q-card>

    <DetailPane v-else title="Kasse nicht gefunden">
      <div class="q-pa-md">
        <q-btn
          color="primary"
          icon="arrow_back"
          label="Zur Kassenliste"
          :to="listPath"
        />
      </div>
    </DetailPane>
    <LogfileRequestDialog v-model="logfileDialog" @request="requestLogfiles" />
  </FullHeightPage>
</template>

<script setup lang="ts">
import { computed, ref, watch } from 'vue'
import { useQuasar } from 'quasar'
import type { QTableColumn } from 'quasar'
import { useRoute } from 'vue-router'

import DetailPane from '@/components/DetailPane.vue'
import FullHeightPage from '@/components/FullHeightPage.vue'
import LogfileRequestDialog from '@/components/LogfileRequestDialog.vue'
import type { LogfileRequest } from '@/components/LogfileRequestDialog.vue'
import PaneSplitter from '@/components/PaneSplitter.vue'
import { clientListView } from '@/composables/useClientListView'
import {
  SERVER_LIST_PATH,
  serverClientsPage
} from '@/composables/useServerClients'
import { useUnsavedChanges } from '@/composables/useUnsavedChanges'
import { CLIENT_STATUS, clientHistory, clients, configFiles } from '@/data/demo'
import type { HistoryEntry } from '@/data/demo'

const $q = useQuasar()
const route = useRoute()

const TAG_OPTIONS = ['BAR', 'DEV', 'PILOT', 'SCO', 'TEST']

// the page serves both lists: /kassen/:id and /kassen-server/:id
// (route meta listPath)
const listPath = computed(() =>
  typeof route.meta.listPath === 'string' ? route.meta.listPath : '/kassen'
)

// prev / next follow the list as sorted and filtered there (server list:
// the loaded page); a client not in it (opened by link) steps through all
const list = computed(() => {
  const shown =
    listPath.value === SERVER_LIST_PATH
      ? serverClientsPage.value
      : clientListView.rows.value
  return shown.some(c => c.id === route.params.id) ? shown : clients
})
const index = computed(() =>
  list.value.findIndex(c => c.id === route.params.id)
)
const client = computed(() => list.value[index.value])
const neighbour = (step: number) => {
  const next = list.value[index.value + step]
  return next ? `${listPath.value}/${next.id}` : ''
}

const tab = ref('general')
const tags = ref<string[]>([])
const savedTags = ref<string[]>([])
const selectedFiles = ref<string[]>([])
const historyType = ref('all')

// reset the form whenever another client is shown (prev / next)
watch(
  client,
  c => {
    const initial = c && c.status !== 'offline' ? ['BAR', 'DEV'] : ['BAR']
    tags.value = [...initial]
    savedTags.value = [...initial]
    selectedFiles.value = []
  },
  { immediate: true }
)

const dirty = computed(() => tags.value.join() !== savedTags.value.join())
// logfile request (demo: no backend, shows what would be sent)
const logfileDialog = ref(false)
function requestLogfiles(value: LogfileRequest) {
  const parts = [
    value.fileFilter
      ? `Dateiname enthält „${value.fileFilter}“`
      : 'alle Dateien',
    value.dateFrom ? `ab ${value.dateFrom}` : 'letzte 48 Stunden'
  ]
  $q.notify({
    message: `Logfiles angefordert: ${parts.join(', ')}`,
    icon: 'cloud_upload'
  })
}

// leaving the page or switching the client asks before discarding
useUnsavedChanges(dirty)
function save() {
  savedTags.value = [...tags.value]
  $q.notify({ message: 'Änderungen gespeichert', icon: 'check' })
}

const structureTags = computed(() =>
  client.value
    ? [
        `CC-${client.value.country}`,
        `POS-${client.value.name.replace(/\D/g, '')}0`,
        'STORE-999'
      ]
    : []
)

const facts = computed(() => {
  const c = client.value
  if (!c) return []
  return [
    { label: 'Computername (Id)', value: `POS-${c.id}` },
    { label: 'Produkt (Version)', value: c.version },
    { label: 'Betriebssystem', value: 'Windows 11 IoT' },
    { label: 'Letzter Cloud-Kontakt', value: '04.12.2026 · 09:42' },
    { label: 'Letzter Cockpit-Kontakt', value: c.lastSeen },
    { label: 'Bons heute', value: c.receiptsToday.toLocaleString('de-AT') }
  ]
})

const files = computed(() => (client.value ? configFiles(client.value) : []))

const history = computed(() =>
  client.value ? clientHistory(client.value) : []
)
const historyTypes = [
  { value: 'all', label: 'Alle' },
  { value: 'cockpit.xml', label: 'cockpit.xml' },
  { value: 'customer.xml', label: 'customer.xml' },
  { value: 'Unbekannt', label: 'Unbekannt' }
]
const historyRows = computed(() =>
  historyType.value === 'all'
    ? history.value
    : history.value.filter(h => h.type === historyType.value)
)
const historyColumns: QTableColumn<HistoryEntry>[] = [
  { name: 'type', label: 'Typ', field: 'type', align: 'left', sortable: true },
  { name: 'date', label: 'Datum', field: 'date', align: 'left' },
  { name: 'status', label: 'Status', field: 'id', align: 'left' },
  {
    name: 'assignedBy',
    label: 'Zugewiesen von',
    field: 'assignedBy',
    align: 'left'
  },
  {
    name: 'overriddenBy',
    label: 'Überschrieben von',
    field: 'overriddenBy',
    align: 'left'
  },
  { name: 'actions', label: 'Aktionen', field: 'id', align: 'right' }
]

// three states per entry, each as icon + tooltip (never color alone)
const statusIcons = (h: HistoryEntry) => [
  h.applied
    ? { icon: 'task_alt', color: 'positive', label: 'Konfiguration angewendet' }
    : {
        icon: 'highlight_off',
        color: 'negative',
        label: 'Konfiguration nicht angewendet'
      },
  h.uploaded
    ? {
        icon: 'cloud_done',
        color: 'positive',
        label: 'In die Cloud hochgeladen'
      }
    : { icon: 'cloud_off', color: 'negative', label: 'Nicht hochgeladen' },
  {
    icon: 'sell',
    color: 'info',
    label: h.tagged ? 'Mit Tags versehen' : 'Ohne Tags'
  }
]
</script>

<style lang="scss">
.client-detail {
  min-height: 0;
}
.client-detail__header {
  padding: 8px 8px 8px 8px;
  gap: 4px;
}
.client-detail__tabs {
  padding: 0 16px;
}
.client-detail__panels {
  min-height: 0;
  background: transparent;

  > .q-panel {
    height: 100%;
  }
}
.client-detail__panel.q-tab-panel {
  height: 100%;
  display: flex;
  flex-direction: column;
  overflow: hidden;
  padding: 16px;
}
.client-detail__facts {
  display: grid;
  grid-template-columns: repeat(auto-fill, minmax(200px, 1fr));
  gap: 12px 24px;
}
.client-detail__empty {
  height: 100%;
  min-height: 160px;
  padding: 16px;
  text-align: center;
}
.client-detail__history {
  flex: 1 1 auto;
  min-height: 0;
}
.client-detail__status {
  display: inline-flex;
  gap: 6px;
}
.client-detail__filter {
  width: 200px;
}
.client-detail__footer {
  gap: 8px;
  padding: 8px 16px;
  border-top: 1px solid
    var(
      --md-sys-color-outline-variant,
      var(--app-separator, rgba(0, 0, 0, 0.12))
    );
}
</style>
