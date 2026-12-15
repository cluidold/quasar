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
          <span class="text-body-small text-on-surface-variant gt-sm">
            Spaltenkopf: Klick sortiert, Umschalt + Klick sortiert zusätzlich
          </span>
        </div>
        <TableViewSummary :view="view" />
      </template>

      <q-table
        v-model:pagination="pagination"
        :rows="rows"
        :columns="view.columns"
        :filter="query"
        :filter-method="filterRows"
        row-key="id"
        flat
        class="client-list__table sticky-header-table"
        :rows-per-page-options="[10, 25, 50, 0]"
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

import DetailPane from '@/components/DetailPane.vue'
import FullHeightPage from '@/components/FullHeightPage.vue'
import TableHeaderCell from '@/components/TableHeaderCell.vue'
import TableViewSummary from '@/components/TableViewSummary.vue'
import { clientListView as view } from '@/composables/useClientListView'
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
// search as set up in Einstellungen → Suche
const filterRows = (list: readonly Client[], q: string) =>
  list.filter(c => matchClient(c, q))
// QTable only paginates: sorting and column filters come from the view
const pagination = ref({ rowsPerPage: searchSettings.rowsPerPage, page: 1 })

const rows = computed(() => view.rows.value)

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
