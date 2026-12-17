<template>
  <!-- One row of a grouped client table (QTable #body slot): a group row
       (collapsible, count, Σ Belege heute) or a client row. The parent
       sets :key="props.key" – used by "Kassen" (local) and
       "Kassen (Server)". -->
  <q-tr
    v-if="isGroupRow(scope.row)"
    class="client-table-row--group"
    tabindex="0"
    :aria-expanded="!view.grouping.isCollapsed(scope.row.key)"
    :data-group-row="scope.row.key"
    :data-group-level="scope.row.level"
    :data-group-continued="scope.row.continued || undefined"
    @click="toggle(scope.row.key)"
    @keydown.enter.space.prevent="toggle(scope.row.key)"
  >
    <q-td :colspan="scope.cols.length">
      <div
        class="client-table-row__group"
        :style="{ paddingLeft: `${scope.row.level * 24}px` }"
      >
        <q-icon
          :name="
            view.grouping.isCollapsed(scope.row.key)
              ? 'chevron_right'
              : 'expand_more'
          "
          size="20px"
        />
        <span class="client-table-row__muted">
          {{ view.column(scope.row.column)?.label }}:
        </span>
        <span>{{ scope.row.label }}</span>
        <span class="client-table-row__count" data-group-count>
          {{ scope.row.count }}
        </span>
        <span v-if="scope.row.continued" class="client-table-row__muted">
          (Fortsetzung)
        </span>
        <q-space />
        <span class="client-table-row__muted" data-group-sum>
          Σ {{ (scope.row.sums.receiptsToday ?? 0).toLocaleString('de-DE') }}
          Belege heute
        </span>
      </div>
    </q-td>
  </q-tr>
  <q-tr
    v-else
    :props="scope"
    class="client-table-row--data"
    :style="{ '--group-depth': view.grouping.groupBy.value.length }"
    @click="emit('open', scope.row)"
  >
    <q-td v-for="col in scope.cols" :key="col.name" :props="scope">
      <template v-if="col.name === 'status'">
        <q-icon
          :name="CLIENT_STATUS[scope.row.status].icon"
          :color="CLIENT_STATUS[scope.row.status].color"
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
        :aria-label="`${scope.row.store} · ${scope.row.name} öffnen`"
        :to="`${listPath}/${scope.row.id}`"
        @click.stop
      />
      <template v-else>{{ col.value }}</template>
    </q-td>
  </q-tr>
</template>

<script setup lang="ts">
import type { QTableColumn } from 'quasar'

import { isGroupRow } from '@/composables/useTableView'
import type { GroupHeader, TableViewState } from '@/composables/useTableView'
import { CLIENT_STATUS } from '@/data/demo'
import type { Client } from '@/data/demo'

// the #body slot scope (only what is used here)
const props = defineProps<{
  scope: {
    key: string
    row: Client | GroupHeader
    cols: (QTableColumn<Client> & { value: unknown })[]
  }
  view: TableViewState<Client>
  // detail page: `${listPath}/${id}`
  listPath: string
}>()
const emit = defineEmits<{ open: [row: Client] }>()

const toggle = (key: string) => props.view.grouping.toggleCollapsed(key)
</script>

<style lang="scss">
.client-table-row--group {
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
.client-table-row__group {
  display: flex;
  align-items: center;
  gap: 8px;
}
.client-table-row__muted {
  color: var(--md-sys-color-on-surface-variant, inherit);
  font-weight: 400;
}
.client-table-row__count {
  min-width: 24px;
  padding: 0 8px;
  border-radius: 12px;
  text-align: center;
  font-size: 0.75rem;
  line-height: 20px;
  background: var(--md-sys-color-secondary-container, rgba(0, 0, 0, 0.08));
  color: var(--md-sys-color-on-secondary-container, inherit);
}
.client-table-row--data {
  cursor: pointer;

  // indented below the innermost group
  > td:first-child {
    padding-left: calc(16px + var(--group-depth, 0) * 24px);
  }
}
</style>
