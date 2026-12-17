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
          <TableGroupSelect :view="view" />
          <q-space />
          <span class="text-body-small text-on-surface-variant gt-md">
            Spaltenkopf: Klick sortiert, Umschalt + Klick sortiert zusätzlich
          </span>
        </div>
        <TableViewSummary :view="view" />
      </template>

      <q-table
        v-model:pagination="pagination"
        :rows="tableRows"
        :columns="view.columns"
        :row-key="rowKey"
        flat
        class="client-list__table sticky-header-table"
        :rows-per-page-options="grouped ? [0] : [10, 25, 50, 0]"
        :pagination-label="paginationLabel"
        @row-click="(_evt: Event, row: Client) => open(row)"
      >
        <!-- multi-column sorting and Excel-like filters (useTableView) -->
        <template #header-cell="props">
          <TableHeaderCell :cell="props" :view="view" />
        </template>
        <template #no-data>
          <div class="full-width row items-center justify-center q-pa-md">
            Keine Kassen für diese Filter.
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
        <!-- grouped: group rows (collapsible, count and sum) + data rows -->
        <template v-if="grouped" #body="props">
          <ClientTableRow
            :key="props.key"
            :scope="props"
            :view="view"
            list-path="/kassen"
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
import { computed, ref, watch } from 'vue'
import { useRouter } from 'vue-router'

import ClientTableRow from '@/components/ClientTableRow.vue'
import DetailPane from '@/components/DetailPane.vue'
import FullHeightPage from '@/components/FullHeightPage.vue'
import TableGroupSelect from '@/components/TableGroupSelect.vue'
import TableHeaderCell from '@/components/TableHeaderCell.vue'
import TableViewSummary from '@/components/TableViewSummary.vue'
import { clientListView as view } from '@/composables/useClientListView'
import { isGroupRow } from '@/composables/useTableView'
import type { GroupedRow } from '@/composables/useTableView'
import {
  matchClient,
  useClientSearch,
  useSearchSettings
} from '@/composables/useSearchSettings'
import { CLIENT_STATUS } from '@/data/demo'
import type { Client, ClientStatus } from '@/data/demo'

const router = useRouter()

const { input: search, query, tooShort } = useClientSearch()
const { settings: searchSettings } = useSearchSettings()
const minCharsHint = computed(
  () => `Mindestens ${searchSettings.minChars} Zeichen`
)
// QTable only paginates: sorting, column filters and grouping come from
// the view, the search (Einstellungen → Suche) is applied here
const pagination = ref({ rowsPerPage: searchSettings.rowsPerPage, page: 1 })

const rows = computed(() =>
  view.rows.value.filter(c => matchClient(c, query.value))
)
watch(query, () => (pagination.value = { ...pagination.value, page: 1 }))

// grouping by the selected columns (toolbar or column menu)
const { grouping } = view
const grouped = computed(() => grouping.groupBy.value.length > 0)
const tableRows = computed<GroupedRow<Client>[]>(() =>
  grouped.value ? grouping.group(rows.value) : rows.value
)
const rowKey = (row: GroupedRow<Client>) => (isGroupRow(row) ? row.key : row.id)

// groups are not split across pages: grouped shows all rows, ungrouping
// restores the previous page size
let pageSize = searchSettings.rowsPerPage
watch(
  grouped,
  now => {
    if (now) {
      if (pagination.value.rowsPerPage !== 0) {
        pageSize = pagination.value.rowsPerPage
      }
      pagination.value = { rowsPerPage: 0, page: 1 }
    } else {
      pagination.value = { rowsPerPage: pageSize, page: 1 }
    }
  },
  { immediate: true }
)

const groupCount = computed(
  () => tableRows.value.filter(r => isGroupRow(r) && r.level === 0).length
)
const paginationLabel = (first: number, end: number, total: number) =>
  grouped.value
    ? `${rows.value.length} Kassen in ${groupCount.value} Gruppen`
    : `${first}–${end} von ${total}`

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
