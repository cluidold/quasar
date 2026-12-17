<template>
  <!-- Column header for QTable's header-cell slot (see useTableView.ts):
       click = sort by this column, Shift + click = add it as another sort
       level; the filter button opens an Excel-like menu (sort, search,
       values with checkboxes). -->
  <q-th
    :props="cell"
    class="table-header-cell"
    :class="{ 'table-header-cell--active': level || filtered }"
    :aria-sort="ariaSort"
  >
    <div
      class="table-header-cell__inner"
      :class="{ 'table-header-cell__inner--end': cell.col.align === 'right' }"
    >
      <span
        v-if="sortable"
        class="table-header-cell__label table-header-cell__label--sortable"
        role="button"
        tabindex="0"
        :title="sortTitle"
        :data-sort-header="name"
        @click="(evt: MouseEvent) => view.toggleSort(name, evt.shiftKey)"
        @keydown.enter.space.prevent="
          (evt: KeyboardEvent) => view.toggleSort(name, evt.shiftKey)
        "
      >
        {{ cell.col.label }}
        <q-icon
          :name="level?.descending ? 'arrow_downward' : 'arrow_upward'"
          size="16px"
          class="table-header-cell__arrow"
          :class="{ 'table-header-cell__arrow--on': level }"
        />
        <span
          v-if="level && view.sortBy.value.length > 1"
          class="table-header-cell__priority"
          :aria-label="`Sortierebene ${level.index + 1}`"
          >{{ level.index + 1 }}</span
        >
      </span>
      <span v-else class="table-header-cell__label">{{ cell.col.label }}</span>

      <q-btn
        v-if="filterable || sortable || groupable"
        flat
        round
        dense
        size="sm"
        :icon="filtered ? 'filter_alt' : 'filter_list'"
        :color="filtered ? 'primary' : undefined"
        class="table-header-cell__menu-btn"
        :aria-label="`${cell.col.label}: sortieren und filtern`"
        :data-filter-button="name"
        @click.stop
      >
        <q-menu
          anchor="bottom left"
          self="top left"
          class="table-header-cell__menu"
          @before-show="startDraft"
        >
          <div class="table-filter" :data-filter-menu="name">
            <q-list v-if="sortable">
              <q-item
                v-close-popup
                clickable
                :active="level && !level.descending"
                data-sort-asc
                @click="view.setSort(name, false)"
              >
                <q-item-section avatar>
                  <q-icon name="arrow_upward" />
                </q-item-section>
                <q-item-section>Aufsteigend sortieren</q-item-section>
              </q-item>
              <q-item
                v-close-popup
                clickable
                :active="level?.descending"
                data-sort-desc
                @click="view.setSort(name, true)"
              >
                <q-item-section avatar>
                  <q-icon name="arrow_downward" />
                </q-item-section>
                <q-item-section>Absteigend sortieren</q-item-section>
              </q-item>
              <q-item
                v-if="level"
                v-close-popup
                clickable
                data-sort-remove
                @click="view.setSort(name, null)"
              >
                <q-item-section avatar><q-icon name="close" /></q-item-section>
                <q-item-section>Sortierung entfernen</q-item-section>
              </q-item>
            </q-list>

            <template v-if="groupable">
              <q-separator v-if="sortable" />
              <q-list>
                <q-item
                  v-close-popup
                  clickable
                  :active="grouped"
                  data-group-toggle
                  @click="view.grouping?.toggleGroupBy(name)"
                >
                  <q-item-section avatar>
                    <q-icon :name="grouped ? 'layers_clear' : 'account_tree'" />
                  </q-item-section>
                  <q-item-section>
                    {{
                      grouped
                        ? 'Gruppierung aufheben'
                        : 'Nach dieser Spalte gruppieren'
                    }}
                  </q-item-section>
                </q-item>
              </q-list>
            </template>

            <template v-if="filterable">
              <q-separator v-if="sortable || groupable" />
              <q-list>
                <q-item
                  v-close-popup
                  clickable
                  :disable="!filtered"
                  data-filter-clear
                  @click="view.setFilter(name, null)"
                >
                  <q-item-section avatar>
                    <q-icon name="filter_alt_off" />
                  </q-item-section>
                  <q-item-section>Filter löschen</q-item-section>
                </q-item>
              </q-list>
              <div class="table-filter__body">
                <q-input
                  v-model="search"
                  outlined
                  dense
                  clearable
                  placeholder="Suchen"
                  autofocus
                  data-filter-search
                >
                  <template #prepend><q-icon name="search" /></template>
                </q-input>
                <q-checkbox
                  v-if="!loading && !loadError"
                  :model-value="allState"
                  toggle-indeterminate
                  label="(Alle auswählen)"
                  class="table-filter__all"
                  data-filter-all
                  @update:model-value="toggleAll"
                />
                <div
                  class="table-filter__values"
                  role="group"
                  :aria-busy="loading"
                >
                  <div v-if="loading" class="table-filter__none">
                    <q-spinner size="20px" class="q-mr-sm" />
                    Werte werden geladen …
                  </div>
                  <div
                    v-else-if="loadError"
                    class="table-filter__none text-negative"
                  >
                    Werte konnten nicht geladen werden.
                    <q-btn
                      flat
                      dense
                      no-caps
                      color="primary"
                      label="Erneut versuchen"
                      @click="startDraft"
                    />
                  </div>
                  <q-checkbox
                    v-else
                    v-for="value in visibleValues"
                    :key="value.label"
                    v-model="draft"
                    :val="value.label"
                    class="table-filter__value"
                    :data-filter-value="value.label"
                  >
                    <span class="table-filter__value-label">{{
                      value.label
                    }}</span>
                    <span class="table-filter__count">{{ value.count }}</span>
                  </q-checkbox>
                  <div
                    v-if="!loading && !loadError && visibleValues.length === 0"
                    class="table-filter__none"
                  >
                    Keine Treffer
                  </div>
                </div>
              </div>
              <div class="table-filter__actions">
                <q-btn
                  v-close-popup
                  outline
                  color="primary"
                  label="Abbrechen"
                  no-caps
                />
                <q-btn
                  v-close-popup
                  unelevated
                  color="primary"
                  label="OK"
                  no-caps
                  :disable="loading || loadError || draft.length === 0"
                  data-filter-ok
                  @click="apply"
                />
              </div>
            </template>
          </div>
        </q-menu>
      </q-btn>
    </div>
  </q-th>
</template>

<script setup lang="ts" generic="T extends Record<string, any>">
import { computed, ref } from 'vue'
import type { QTableColumn } from 'quasar'

import type { FilterValue, TableViewState } from '@/composables/useTableView'

const props = defineProps<{
  // scope of QTable's header-cell slot
  cell: { col: QTableColumn<T> } & Record<string, unknown>
  view: TableViewState<T>
}>()

const name = computed(() => props.cell.col.name)
const sortable = computed(() => props.view.isSortable(name.value))
const filterable = computed(() => props.view.isFilterable(name.value))
const level = computed(() => props.view.sortLevel(name.value))
const filtered = computed(() => name.value in props.view.filters.value)
const groupable = computed(
  () => props.view.grouping?.isGroupable(name.value) ?? false
)
const grouped = computed(
  () => props.view.grouping?.groupBy.value.includes(name.value) ?? false
)

const ariaSort = computed(() =>
  !level.value ? undefined : level.value.descending ? 'descending' : 'ascending'
)
const sortTitle =
  'Klick: nur nach dieser Spalte sortieren · Umschalt + Klick: weitere Sortierebene'

// the menu works on a draft; OK applies it, Abbrechen / closing drops it
const search = ref<string | null>('')
const draft = ref<string[]>([])
// the values come from the view: at once (local data) or from the server
const values = ref<FilterValue[]>([])
const loading = ref(false)
const loadError = ref(false)
let request = 0

async function startDraft() {
  search.value = ''
  loadError.value = false
  const current = ++request
  const result = props.view.values(name.value)
  if (result instanceof Promise) {
    loading.value = true
    values.value = []
  }
  try {
    const loaded = await result
    // a later opening wins over a slow earlier answer
    if (current !== request) return
    values.value = loaded
    draft.value =
      props.view.filters.value[name.value]?.slice() ?? loaded.map(v => v.label)
  } catch {
    if (current === request) loadError.value = true
  } finally {
    if (current === request) loading.value = false
  }
}

// every value with rows selected = no filter
function apply() {
  const everything = values.value.every(
    v => v.count === 0 || draft.value.includes(v.label)
  )
  props.view.setFilter(name.value, everything ? null : draft.value)
}

const visibleValues = computed(() => {
  const text = (search.value ?? '').trim().toLowerCase()
  return text
    ? values.value.filter(v => v.label.toLowerCase().includes(text))
    : values.value
})

// "(Alle auswählen)" works on the values the search shows (like Excel)
const allState = computed(() => {
  const shown = visibleValues.value.map(v => v.label)
  const selected = shown.filter(v => draft.value.includes(v)).length
  return selected === 0 ? false : selected === shown.length ? true : null
})

function toggleAll() {
  const shown = visibleValues.value.map(v => v.label)
  draft.value =
    allState.value === true
      ? draft.value.filter(v => !shown.includes(v))
      : [...new Set([...draft.value, ...shown])]
}
</script>

<style lang="scss">
.table-header-cell__inner {
  display: inline-flex;
  align-items: center;
  gap: 2px;
}
.table-header-cell__label {
  display: inline-flex;
  align-items: center;
  gap: 4px;
}
.table-header-cell__label--sortable {
  cursor: pointer;
  user-select: none;
  border-radius: 4px;

  &:focus-visible {
    outline: 2px solid var(--md-sys-color-primary, var(--q-primary));
    outline-offset: 2px;
  }
}
// the arrow shows on hover (as a hint) and stays when the column is sorted
.table-header-cell__arrow {
  opacity: 0;
  transition: opacity 0.15s;
}
.table-header-cell__label--sortable:hover .table-header-cell__arrow,
.table-header-cell__arrow--on {
  opacity: 1;
}
.table-header-cell__arrow--on {
  color: var(--md-sys-color-primary, var(--q-primary));
}
.table-header-cell__priority {
  min-width: 16px;
  height: 16px;
  padding: 0 4px;
  border-radius: 8px;
  font-size: 11px;
  line-height: 16px;
  text-align: center;
  background: var(--md-sys-color-secondary-container, rgba(0, 0, 0, 0.12));
  color: var(--md-sys-color-on-secondary-container, inherit);
}
.table-header-cell__menu-btn {
  opacity: 0.6;
}
.table-header-cell:hover .table-header-cell__menu-btn,
.table-header-cell__menu-btn:focus-visible,
.table-header-cell--active .table-header-cell__menu-btn {
  opacity: 1;
}

// ---- filter menu ----------------------------------------------------------
.table-filter {
  width: 280px;
  max-width: calc(100vw - 32px);
}
.table-filter__body {
  padding: 8px 12px 0;
}
.table-filter__all {
  margin: 4px 0 0 -8px;
}
.table-filter__values {
  max-height: 240px;
  overflow-y: auto;
  margin: 0 -12px;
  padding: 0 12px 0 4px;
  border-top: 1px solid
    var(
      --md-sys-color-outline-variant,
      var(--app-separator, rgba(0, 0, 0, 0.12))
    );
}
.table-filter__value {
  // QCheckbox is inline: one value per line
  width: 100%;

  .q-checkbox__label {
    flex: 1 1 auto;
    display: flex;
    gap: 8px;
    min-width: 0;
  }
}
.table-filter__value-label {
  flex: 1 1 auto;
  overflow: hidden;
  text-overflow: ellipsis;
  white-space: nowrap;
}
.table-filter__count {
  color: var(--md-sys-color-on-surface-variant, inherit);
  opacity: 0.8;
  font-variant-numeric: tabular-nums;
}
.table-filter__none {
  display: flex;
  align-items: center;
  flex-wrap: wrap;
  padding: 12px 8px;
  color: var(--md-sys-color-on-surface-variant, inherit);
}
.table-filter__actions {
  display: flex;
  justify-content: flex-end;
  gap: 8px;
  padding: 12px;
}
</style>
