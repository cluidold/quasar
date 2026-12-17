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
          <q-select
            v-model="groupBy"
            :options="groupOptions"
            label="Gruppieren nach"
            multiple
            use-chips
            emit-value
            map-options
            outlined
            dense
            options-dense
            clearable
            class="client-list__group-select"
            data-group-select
          >
            <template #prepend><q-icon name="account_tree" /></template>
          </q-select>
          <template v-if="grouped">
            <q-btn
              flat
              round
              icon="unfold_more"
              aria-label="Alle Gruppen aufklappen"
              data-group-expand-all
              @click="grouping.expandAll()"
            >
              <q-tooltip>Alle aufklappen</q-tooltip>
            </q-btn>
            <q-btn
              flat
              round
              icon="unfold_less"
              aria-label="Alle Gruppen zuklappen"
              data-group-collapse-all
              @click="grouping.collapseAll(rows)"
            >
              <q-tooltip>Alle zuklappen</q-tooltip>
            </q-btn>
          </template>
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
        :class="{ 'client-list__table--grouped': grouped }"
        :style="{ '--group-depth': groupBy.length }"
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
        <!-- grouped: group rows (collapsible, count and sum) + data rows;
             :key is required – v-if / v-else would otherwise give every
             row the same key and Vue mixes up the rows -->
        <template v-if="grouped" #body="props">
          <q-tr
            v-if="isGroupRow(props.row)"
            :key="props.key"
            class="client-list__group"
            tabindex="0"
            :aria-expanded="!grouping.isCollapsed(props.row.key)"
            :data-group-row="props.row.key"
            :data-group-level="props.row.level"
            @click="grouping.toggleCollapsed(props.row.key)"
            @keydown.enter.space.prevent="
              grouping.toggleCollapsed(props.row.key)
            "
          >
            <q-td :colspan="props.cols.length">
              <div
                class="client-list__group-inner"
                :style="{ paddingLeft: `${props.row.level * 24}px` }"
              >
                <q-icon
                  :name="
                    grouping.isCollapsed(props.row.key)
                      ? 'chevron_right'
                      : 'expand_more'
                  "
                  size="20px"
                />
                <span class="client-list__group-column">
                  {{ view.column(props.row.column)?.label }}:
                </span>
                <span class="client-list__group-label">
                  {{ props.row.label }}
                </span>
                <span class="client-list__group-count" data-group-count>
                  {{ props.row.rows.length }}
                </span>
                <q-space />
                <span class="client-list__group-sum" data-group-sum>
                  Σ {{ receipts(props.row.rows) }} Belege heute
                </span>
              </div>
            </q-td>
          </q-tr>
          <q-tr v-else :key="props.key" :props="props" @click="open(props.row)">
            <q-td v-for="col in props.cols" :key="col.name" :props="props">
              <template v-if="col.name === 'status'">
                <q-icon
                  :name="CLIENT_STATUS[props.row.status as ClientStatus].icon"
                  :color="CLIENT_STATUS[props.row.status as ClientStatus].color"
                  size="20px"
                  class="q-mr-sm"
                />
                {{ col.value }}
              </template>
              <q-btn
                v-else-if="col.name === 'open'"
                flat
                round
                dense
                icon="chevron_right"
                :aria-label="`${props.row.store} · ${props.row.name} öffnen`"
                :to="`/kassen/${props.row.id}`"
                @click.stop
              />
              <template v-else>{{ col.value }}</template>
            </q-td>
          </q-tr>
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

import DetailPane from '@/components/DetailPane.vue'
import FullHeightPage from '@/components/FullHeightPage.vue'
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
const groupBy = computed({
  get: () => grouping.groupBy.value,
  set: (names: string[] | null) => (grouping.groupBy.value = names ?? [])
})
const grouped = computed(() => groupBy.value.length > 0)
const groupOptions = view.columns
  .filter(c => grouping.isGroupable(c.name))
  .map(c => ({ label: c.label, value: c.name }))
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

const receipts = (list: readonly Client[]) =>
  list.reduce((sum, c) => sum + c.receiptsToday, 0).toLocaleString('de-DE')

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
.client-list__group-select {
  min-width: 220px;
  max-width: 420px;
}
.client-list__group {
  cursor: pointer;
  background: var(--md-sys-color-surface-container, rgba(0, 0, 0, 0.04));

  > td {
    font-weight: 500;
  }
  &:focus-visible {
    outline: 2px solid var(--md-sys-color-primary, currentColor);
    outline-offset: -2px;
  }
}
.client-list__group-inner {
  display: flex;
  align-items: center;
  gap: 8px;
}
.client-list__group-column,
.client-list__group-sum {
  color: var(--md-sys-color-on-surface-variant, inherit);
  font-weight: 400;
}
.client-list__group-count {
  min-width: 24px;
  padding: 0 8px;
  border-radius: 12px;
  text-align: center;
  font-size: 0.75rem;
  line-height: 20px;
  background: var(--md-sys-color-secondary-container, rgba(0, 0, 0, 0.08));
  color: var(--md-sys-color-on-secondary-container, inherit);
}
// data rows: indented below their innermost group
.client-list__table--grouped
  tbody
  tr:not(.client-list__group)
  > td:first-child {
  padding-left: calc(16px + var(--group-depth) * 24px);
}
</style>
