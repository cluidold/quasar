<template>
  <FullHeightPage>
    <!-- master like "Kassen", but the server pages, sorts and filters
         (dummy backend src/data/clientApi.ts with network delays) -->
    <DetailPane
      :title="`Kassen (${clientCount})`"
      body-class="client-server-list__body"
    >
      <template #actions>
        <q-input
          v-model="searchInput"
          outlined
          dense
          clearable
          placeholder="Suche"
          class="client-server-list__search"
          data-server-search
        >
          <template #append><q-icon name="search" /></template>
        </q-input>
      </template>
      <template #toolbar>
        <div class="row items-center q-gutter-sm">
          <q-btn
            flat
            round
            icon="refresh"
            aria-label="Aktualisieren"
            :loading="isLoading"
            @click="loadClientsPaged"
          />
          <TableGroupSelect :view="view" />
          <q-space />
          <span class="text-body-small text-on-surface-variant gt-sm">
            Seiten, Sortierung, Filter und Gruppen kommen vom Server
          </span>
        </div>
        <TableViewSummary :view="view" />
      </template>

      <q-table
        v-model:pagination="pagination"
        :rows="entities"
        :columns="view.columns"
        :loading="isLoading"
        :row-key="rowKey"
        flat
        class="client-server-list__table sticky-header-table"
        :rows-per-page-options="[10, 25, 50, 0]"
        :pagination-label="paginationLabel"
        @request="onRequest"
        @row-click="(_evt: Event, row: Client) => open(row)"
      >
        <!-- multi-column sorting and Excel-like filters, values from the
             server (useTableView: createTableViewState) -->
        <template #header-cell="props">
          <TableHeaderCell :cell="props" :view="view" />
        </template>
        <template #no-data>
          <div
            v-if="!isLoading"
            class="full-width row items-center justify-center q-pa-md"
          >
            Keine Kassen für diese Suche / Filter.
            <q-btn
              flat
              dense
              no-caps
              color="primary"
              label="Filter löschen"
              class="q-ml-sm"
              @click="view.clearFilters()"
            />
          </div>
        </template>
        <!-- grouped: the server sends group headers (count and Σ over all
             matching clients) and the clients of expanded groups -->
        <template v-if="grouped" #body="props">
          <ClientTableRow
            :key="props.key"
            :scope="props"
            :view="view"
            :list-path="SERVER_LIST_PATH"
            @open="open"
          />
        </template>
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
              :to="`${SERVER_LIST_PATH}/${props.row.id}`"
              @click.stop
            />
          </q-td>
        </template>
      </q-table>
    </DetailPane>
  </FullHeightPage>
</template>

<script setup lang="ts">
import { computed, onBeforeUnmount, onMounted, ref, watch } from 'vue'
import { useRouter } from 'vue-router'

import ClientTableRow from '@/components/ClientTableRow.vue'
import DetailPane from '@/components/DetailPane.vue'
import FullHeightPage from '@/components/FullHeightPage.vue'
import TableGroupSelect from '@/components/TableGroupSelect.vue'
import TableHeaderCell from '@/components/TableHeaderCell.vue'
import TableViewSummary from '@/components/TableViewSummary.vue'
import {
  SERVER_LIST_PATH,
  useServerClients
} from '@/composables/useServerClients'
import { isGroupRow } from '@/composables/useTableView'
import type { ClientListRow } from '@/data/clientApi'
import { CLIENT_STATUS } from '@/data/demo'
import type { Client, ClientStatus } from '@/data/demo'

const router = useRouter()

const {
  isLoading,
  searchQuery,
  entities,
  clientCount,
  groupCount,
  pagination,
  view,
  onRequest,
  loadClientsPaged,
  cancelRequest
} = useServerClients()

// by the loaded rows, not by view.grouping: until the server answers, the
// table still shows the previous (grouped or ungrouped) page
const grouped = computed(() => entities.value.some(row => isGroupRow(row)))
const rowKey = (row: ClientListRow) => (isGroupRow(row) ? row.key : row.id)
// grouped, the pages count group rows too
const paginationLabel = (first: number, end: number, total: number) =>
  grouped.value
    ? `${first}–${end} von ${total} Zeilen · ${clientCount.value} Kassen in ${groupCount.value} Gruppen`
    : `${first}–${end} von ${total}`

// search field → query after a short pause (one request, not one per key)
const searchInput = ref<string | null>(searchQuery.value)
let timer: ReturnType<typeof setTimeout> | undefined
watch(searchInput, value => {
  clearTimeout(timer)
  timer = setTimeout(() => (searchQuery.value = value ?? ''), 400)
})

// fresh data on every visit (the state – page, sorting, filters – stays)
onMounted(() => void loadClientsPaged())
onBeforeUnmount(() => {
  clearTimeout(timer)
  cancelRequest()
})

function open(row: Client) {
  void router.push(`${SERVER_LIST_PATH}/${row.id}`)
}
</script>

<style lang="scss">
.client-server-list__body {
  display: flex;
  overflow: hidden !important;
}
.client-server-list__table {
  flex: 1 1 auto;
  min-height: 0;
  max-height: 100%;

  tbody tr {
    cursor: pointer;
  }
}
.client-server-list__search {
  width: 240px;
}
</style>
