<template>
  <FullHeightPage>
    <!-- master: 1 column, a row opens the detail page -->
    <DetailPane
      :title="`Kassen (${rows.length})`"
      body-class="client-list__body"
    >
      <template #actions>
        <q-input
          v-model="search"
          outlined
          dense
          clearable
          placeholder="Suche"
          class="client-list__search"
          :hint="tooShort ? minCharsHint : undefined"
          hide-bottom-space
        >
          <template #append><q-icon name="search" /></template>
        </q-input>
      </template>
      <template #toolbar>
        <div class="row items-center q-gutter-sm">
          <q-btn color="primary" icon="add" label="Kasse anlegen" />
          <q-btn flat round icon="refresh" aria-label="Aktualisieren" />
          <q-space />
          <q-btn-toggle
            v-model="status"
            outline
            no-caps
            toggle-color="secondary-container"
            toggle-text-color="on-secondary-container"
            :options="statusOptions"
          />
        </div>
      </template>

      <q-table
        v-model:pagination="pagination"
        :rows="rows"
        :columns="columns"
        :filter="query"
        :filter-method="filterRows"
        row-key="id"
        flat
        class="client-list__table sticky-header-table"
        :rows-per-page-options="[10, 25, 50, 0]"
        @row-click="(_evt: Event, row: Client) => open(row)"
      >
        <template #body-cell-status="props">
          <q-td :props="props">
            <q-icon
              :name="CLIENT_STATUS[props.row.status as ClientStatus].icon"
              :color="CLIENT_STATUS[props.row.status as ClientStatus].color"
              size="20px"
              class="q-mr-sm"
            />
            {{ CLIENT_STATUS[props.row.status as ClientStatus].label }}
          </q-td>
        </template>
        <template #body-cell-open="props">
          <q-td :props="props" auto-width>
            <q-btn
              flat
              round
              dense
              icon="chevron_right"
              :aria-label="`${props.row.store} · ${props.row.name} öffnen`"
              :to="`/kassen/${props.row.id}`"
              @click.stop
            />
          </q-td>
        </template>
      </q-table>
    </DetailPane>
  </FullHeightPage>
</template>

<script setup lang="ts">
import { computed, ref } from 'vue'
import { useRouter } from 'vue-router'
import type { QTableColumn } from 'quasar'

import DetailPane from '@/components/DetailPane.vue'
import FullHeightPage from '@/components/FullHeightPage.vue'
import {
  matchClient,
  useClientSearch,
  useSearchSettings
} from '@/composables/useSearchSettings'
import { CLIENT_STATUS, clients } from '@/data/demo'
import type { Client, ClientStatus } from '@/data/demo'

const router = useRouter()

const { input: search, query, tooShort } = useClientSearch()
const { settings: searchSettings } = useSearchSettings()
const minCharsHint = computed(
  () => `Mindestens ${searchSettings.minChars} Zeichen`
)
// search as set up in Einstellungen → Suche
const filterRows = (list: readonly Client[], q: string) =>
  list.filter(c => matchClient(c, q))
const status = ref<'all' | ClientStatus>('all')
// unsorted by default, so the list order matches prev / next in the detail page
const pagination = ref({ rowsPerPage: searchSettings.rowsPerPage, page: 1 })

const statusOptions = [
  { value: 'all', label: 'Alle' },
  ...(Object.keys(CLIENT_STATUS) as ClientStatus[]).map(value => ({
    value,
    label: CLIENT_STATUS[value].label,
    icon: CLIENT_STATUS[value].icon
  }))
]

const rows = computed(() =>
  status.value === 'all'
    ? clients
    : clients.filter(c => c.status === status.value)
)

const columns: QTableColumn<Client>[] = [
  {
    name: 'status',
    label: 'Status',
    field: 'status',
    align: 'left',
    sortable: true
  },
  {
    name: 'id',
    label: 'Kassen-ID',
    field: 'id',
    align: 'left',
    sortable: true
  },
  {
    name: 'store',
    label: 'Filiale',
    field: 'store',
    align: 'left',
    sortable: true
  },
  {
    name: 'name',
    label: 'Kasse',
    field: 'name',
    align: 'left',
    sortable: true
  },
  { name: 'ip', label: 'IP-Adresse', field: 'ip', align: 'left' },
  {
    name: 'version',
    label: 'Software',
    field: 'version',
    align: 'left',
    sortable: true
  },
  {
    name: 'lastSeen',
    label: 'Zuletzt gesehen',
    field: 'lastSeen',
    align: 'left'
  },
  { name: 'open', label: '', field: 'id', align: 'right' }
]

function open(row: Client) {
  void router.push(`/kassen/${row.id}`)
}
</script>

<style lang="scss">
.client-list__body {
  display: flex;
  overflow: hidden !important;
}
.client-list__table {
  flex: 1 1 auto;
  min-height: 0;
  max-height: 100%;

  tbody tr {
    cursor: pointer;
  }
}
.client-list__search {
  width: 240px;
}
</style>
