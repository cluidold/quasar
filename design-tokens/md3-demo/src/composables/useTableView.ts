// Sorting by several columns and Excel-like value filters for a QTable.
//
// QTable sorts by one column and has no column filters, so the view does
// both itself and hands QTable the finished rows; QTable only paginates.
//
//   const view = createTableView({
//     columns,                      // QTableColumn[] (sortable: true = sortable)
//     rows: () => clients,          // source rows
//     filterable: ['status', 'store', 'version']
//   })
//   <q-table :rows="view.rows.value" :columns="view.columns" …>
//     <template #header-cell="props">
//       <TableHeaderCell :props="props" :view="view" />
//     </template>
//   </q-table>
//   <TableViewSummary :view="view" />   // active sorting / filters as chips
//
// Create the view outside a component (module level) to keep sorting and
// filters while the user is on another page (e.g. master → detail).
//
// Sorting: a list of levels, the first one decides first (like Excel's
// "Sortieren" dialog). Filters: per column the selected display values
// (what the cell shows, after `format`); a column without entry is not
// filtered.

import { computed, ref } from 'vue'
import type { ComputedRef, Ref } from 'vue'
import type { QTableColumn } from 'quasar'

export interface SortLevel {
  name: string
  descending: boolean
}

export interface FilterValue {
  // display value (what the cell shows); EMPTY for empty cells
  label: string
  // rows with this value (among the rows the other filters let through)
  count: number
}

export const EMPTY = '(Leer)'

export interface TableView<T extends Record<string, any>> {
  // columns for QTable: sorting is done by the view, so QTable's own header
  // click sorting is switched off
  columns: QTableColumn<T>[]
  // source rows filtered and sorted
  rows: ComputedRef<T[]>
  sortBy: Ref<SortLevel[]>
  filters: Ref<Record<string, string[]>>
  column: (name: string) => QTableColumn<T> | undefined
  isSortable: (name: string) => boolean
  isFilterable: (name: string) => boolean
  // click on a column header: alone (replaces the sorting, asc → desc →
  // none) or additive (Shift: adds / turns / removes this level)
  toggleSort: (name: string, additive: boolean) => void
  // set this column's level (kept in place, else appended); null removes it
  setSort: (name: string, descending: boolean | null) => void
  sortLevel: (name: string) => (SortLevel & { index: number }) | undefined
  // values of a column with counts, among the rows the OTHER filters let
  // through (like Excel), in the column's sort order
  values: (name: string) => FilterValue[]
  // null or every value selected removes the filter
  setFilter: (name: string, selected: readonly string[] | null) => void
  clearFilters: () => void
  clearSort: () => void
}

function rawValue<T extends Record<string, any>>(
  col: QTableColumn<T>,
  row: T
): unknown {
  return typeof col.field === 'function'
    ? col.field(row)
    : row[col.field as string]
}

function displayValue<T extends Record<string, any>>(
  col: QTableColumn<T>,
  row: T
): string {
  const raw = rawValue(col, row)
  const text = col.format ? col.format(raw, row) : raw
  return text === null || text === undefined || text === ''
    ? EMPTY
    : String(text)
}

const collator = new Intl.Collator(undefined, {
  numeric: true,
  sensitivity: 'base'
})

function compareRaw(a: unknown, b: unknown): number {
  if (typeof a === 'number' && typeof b === 'number') return a - b
  if (a === b) return 0
  // empty values last
  if (a === null || a === undefined || a === '') return 1
  if (b === null || b === undefined || b === '') return -1
  return collator.compare(String(a), String(b))
}

function compareBy<T extends Record<string, any>>(
  col: QTableColumn<T>,
  a: T,
  b: T
): number {
  const va = rawValue(col, a)
  const vb = rawValue(col, b)
  return col.sort ? col.sort(va, vb, a, b) : compareRaw(va, vb)
}

export function createTableView<T extends Record<string, any>>(options: {
  columns: QTableColumn<T>[]
  rows: () => readonly T[]
  // column names with a filter menu
  filterable?: readonly string[]
  sortBy?: SortLevel[]
}): TableView<T> {
  const byName = new Map(options.columns.map(c => [c.name, c]))
  const sortable = new Set(
    options.columns.filter(c => c.sortable).map(c => c.name)
  )
  const filterable = new Set(options.filterable ?? [])

  const sortBy = ref<SortLevel[]>(options.sortBy ?? [])
  const filters = ref<Record<string, string[]>>({})

  // rows passing all filters, except the one of `skip`
  function filtered(skip?: string): T[] {
    const active = Object.entries(filters.value)
      .filter(([name]) => name !== skip)
      .map(([name, selected]) => ({
        col: byName.get(name),
        selected: new Set(selected)
      }))
    return options
      .rows()
      .filter(row =>
        active.every(
          ({ col, selected }) => !col || selected.has(displayValue(col, row))
        )
      )
  }

  const rows = computed(() => {
    const list = filtered()
    const levels = sortBy.value
      .map(level => ({ col: byName.get(level.name), dir: level.descending }))
      .filter(
        (l): l is { col: QTableColumn<T>; dir: boolean } => l.col !== undefined
      )
    if (levels.length === 0) return list
    // Array.prototype.sort is stable: equal rows keep the source order
    return list.sort((a, b) => {
      for (const { col, dir } of levels) {
        const result = compareBy(col, a, b)
        if (result !== 0) return dir ? -result : result
      }
      return 0
    })
  })

  function sortLevel(name: string) {
    const index = sortBy.value.findIndex(l => l.name === name)
    const level = sortBy.value[index]
    return level ? { ...level, index } : undefined
  }

  function setSort(name: string, descending: boolean | null) {
    const rest = sortBy.value.filter(l => l.name !== name)
    if (descending === null) {
      sortBy.value = rest
      return
    }
    const index = sortBy.value.findIndex(l => l.name === name)
    sortBy.value =
      index === -1
        ? [...rest, { name, descending }]
        : sortBy.value.map(l => (l.name === name ? { name, descending } : l))
  }

  function toggleSort(name: string, additive: boolean) {
    const current = sortLevel(name)
    if (additive) {
      // asc → desc → removed, other levels stay
      setSort(
        name,
        current === undefined ? false : current.descending ? null : true
      )
      return
    }
    const alone = sortBy.value.length === 1 && current !== undefined
    sortBy.value = !alone
      ? [{ name, descending: false }]
      : current.descending
        ? []
        : [{ name, descending: true }]
  }

  function values(name: string): FilterValue[] {
    const col = byName.get(name)
    if (!col) return []
    // one representative row per value, to sort the values like the column
    const found = new Map<string, { row: T; count: number }>()
    for (const row of filtered(name)) {
      const label = displayValue(col, row)
      const entry = found.get(label)
      if (entry) entry.count++
      else found.set(label, { row, count: 1 })
    }
    // values selected before stay in the list (with 0 rows), so they can
    // be deselected
    for (const label of filters.value[name] ?? []) {
      if (!found.has(label))
        found.set(label, { row: undefined as unknown as T, count: 0 })
    }
    return [...found.entries()]
      .sort(([la, a], [lb, b]) =>
        a.row === undefined || b.row === undefined
          ? collator.compare(la, lb)
          : compareBy(col, a.row, b.row) || collator.compare(la, lb)
      )
      .map(([label, { count }]) => ({ label, count }))
  }

  function setFilter(name: string, selected: readonly string[] | null) {
    const { [name]: _removed, ...rest } = filters.value
    const all = values(name)
    const everything =
      selected !== null &&
      all.every(v => v.count === 0 || selected.includes(v.label))
    filters.value =
      selected === null || everything
        ? rest
        : { ...rest, [name]: [...selected] }
  }

  return {
    columns: options.columns.map(c => ({ ...c, sortable: false })),
    rows,
    sortBy,
    filters,
    column: name => byName.get(name),
    isSortable: name => sortable.has(name),
    isFilterable: name => filterable.has(name),
    toggleSort,
    setSort,
    sortLevel,
    values,
    setFilter,
    clearFilters: () => {
      filters.value = {}
    },
    clearSort: () => {
      sortBy.value = []
    }
  }
}
