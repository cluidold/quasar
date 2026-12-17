<template>
  <!-- "Gruppieren nach" for a table view (useTableView.ts): the groupable
       columns, several at once (outermost first), plus expand / collapse
       all while grouped -->
  <div class="table-group-select">
    <q-select
      v-model="groupBy"
      :options="options"
      label="Gruppieren nach"
      multiple
      use-chips
      emit-value
      map-options
      outlined
      dense
      options-dense
      clearable
      class="table-group-select__field"
      data-group-select
    >
      <template #prepend><q-icon name="account_tree" /></template>
    </q-select>
    <template v-if="groupBy.length">
      <q-btn
        flat
        round
        icon="unfold_more"
        aria-label="Alle Gruppen aufklappen"
        data-group-expand-all
        @click="view.grouping.expandAll()"
      >
        <q-tooltip>Alle aufklappen</q-tooltip>
      </q-btn>
      <q-btn
        flat
        round
        icon="unfold_less"
        aria-label="Alle Gruppen zuklappen"
        data-group-collapse-all
        @click="view.grouping.collapseAll()"
      >
        <q-tooltip>Alle zuklappen</q-tooltip>
      </q-btn>
    </template>
  </div>
</template>

<script setup lang="ts" generic="T extends Record<string, any>">
import { computed } from 'vue'

import type { TableViewState } from '@/composables/useTableView'

const props = defineProps<{ view: TableViewState<T> }>()

const groupBy = computed({
  get: () => props.view.grouping.groupBy.value,
  set: (names: string[] | null) => {
    props.view.grouping.groupBy.value = names ?? []
  }
})
const options = computed(() =>
  props.view.columns
    .filter(c => props.view.grouping.isGroupable(c.name))
    .map(c => ({ label: c.label, value: c.name }))
)
</script>

<style lang="scss">
.table-group-select {
  display: flex;
  align-items: center;
  gap: 4px;
}
.table-group-select__field {
  min-width: 220px;
  max-width: 420px;
}
</style>
