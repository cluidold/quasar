<template>
  <!-- Active sorting and filters of a table view (useTableView.ts) as
       chips; each chip removes its level / filter, "Zurücksetzen" all -->
  <div
    v-if="view.sortBy.value.length || filterNames.length"
    class="table-view-summary"
    data-table-view-summary
  >
    <template v-if="view.sortBy.value.length">
      <span class="table-view-summary__caption">Sortiert:</span>
      <q-chip
        v-for="(level, i) in view.sortBy.value"
        :key="`sort-${level.name}`"
        removable
        dense
        :icon="level.descending ? 'arrow_downward' : 'arrow_upward'"
        :label="`${view.sortBy.value.length > 1 ? `${i + 1}. ` : ''}${label(level.name)}`"
        :remove-aria-label="`Sortierung nach ${label(level.name)} entfernen`"
        :data-sort-chip="level.name"
        @remove="view.setSort(level.name, null)"
      />
    </template>
    <template v-if="filterNames.length">
      <span class="table-view-summary__caption">Gefiltert:</span>
      <q-chip
        v-for="name in filterNames"
        :key="`filter-${name}`"
        removable
        dense
        icon="filter_alt"
        :label="`${label(name)}: ${filterText(name)}`"
        :remove-aria-label="`Filter ${label(name)} löschen`"
        :data-filter-chip="name"
        @remove="view.setFilter(name, null)"
      />
    </template>
    <q-btn
      flat
      dense
      no-caps
      color="primary"
      icon="restart_alt"
      label="Zurücksetzen"
      data-table-view-reset
      @click="reset"
    />
  </div>
</template>

<script setup lang="ts" generic="T extends Record<string, any>">
import { computed } from 'vue'

import type { TableView } from '@/composables/useTableView'

const props = defineProps<{ view: TableView<T> }>()

const filterNames = computed(() => Object.keys(props.view.filters.value))
const label = (name: string) => props.view.column(name)?.label ?? name

// up to two values by name, else "3 von 7"
function filterText(name: string) {
  const selected = props.view.filters.value[name] ?? []
  if (selected.length <= 2) return selected.join(', ')
  return `${selected.length} von ${props.view.values(name).length}`
}

function reset() {
  props.view.clearSort()
  props.view.clearFilters()
}
</script>

<style lang="scss">
.table-view-summary {
  display: flex;
  flex-wrap: wrap;
  align-items: center;
  gap: 4px 8px;
  padding: 8px 0 0;
}
.table-view-summary__caption {
  color: var(--md-sys-color-on-surface-variant, inherit);
  font-size: var(--md-sys-typescale-label-large-size, 0.875rem);
}
</style>
