// Sorting by several columns and Excel-like value filters for a QTable.
//
// QTable sorts by one column and has no column filters. The table view
// holds the sorting (several levels) and the filters (selected values per
// column); TableHeaderCell (header-cell slot) and TableViewSummary (chips)
// operate it. Two flavours:
//
// Local data – the view sorts and filters itself, QTable only paginates:
//
//   const view = createTableView({
//     columns,                      // QTableColumn[] (sortable: true = sortable)
//     rows: () => clients,          // source rows
//     filterable: ['status', 'store', 'version']
//   })
//   <q-table :rows="view.rows.value" :columns="view.columns" …>
//     <template #header-cell="props">
//       <TableHeaderCell :cell="props" :view="view" />
//     </template>
//   </q-table>
//
// Server-side pagination – the view only holds the state; the page sends
// sortBy / filters with the request and reloads when they change; the
// filter menu asks the server for a column's values:
//
//   const view = createTableViewState({
//     columns, filterable: [...],
//     values: (name, filtersOfOtherColumns) => api.columnValues(name, …)
//   })
//   watch([view.sortBy, view.filters], () => reloadFromPage1())
//
// Grouping: `groupable` names the columns to group by. Locally
// `view.grouping.group(rows)` turns the (sorted) rows into a flat list of
// group rows and data rows for a `#body` slot (ClientListPage.vue); a
// server gets groupBy and the collapsed groups and returns such a list
// page by page (groupRows(), clientApi.ts, ClientServerListPage.vue):
//
//   const view = createTableView({ …, groupable: ['status', 'store'] })
//   view.grouping.groupBy.value = ['store', 'status']   // Filiale › Status
//
// Create the view outside a component (module level) to keep sorting and
// filters while the user is on another page (e.g. master → detail).
//
// Sorting: a list of levels, the first one decides first (like Excel's
// "Sortieren" dialog). Filters: per column the selected display values
// (what the cell shows, after `format`); a column without entry is not
// filtered.

import { computed, ref, watch } from 'vue'
import type { ComputedRef, Ref } from 'vue'
import type { QTableColumn } from 'quasar'

export interface SortLevel {
  name: string
  descending: boolean
}

// column name → selected display values
export type ColumnFilters = Record<string, string[]>

export interface FilterValue {
  // display value (what the cell shows); EMPTY for empty cells
  label: string
  // rows with this value (among the rows the other filters let through)
  count: number
}

export const EMPTY = '(Leer)'

// what TableHeaderCell and TableViewSummary need
export interface TableViewState<T extends Record<string, any>> {
  // columns for QTable: sorting is done by the view (or the server), so
  // QTable's own header click sorting is switched off
  columns: QTableColumn<T>[]
  sortBy: Ref<SortLevel[]>
  filters: Ref<ColumnFilters>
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
  // through (like Excel), in the column's sort order; a Promise when they
  // come from a server
  values: (name: string) => FilterValue[] | Promise<FilterValue[]>
  // null removes the filter
  setFilter: (name: string, selected: readonly string[] | null) => void
  clearFilters: () => void
  clearSort: () => void
  // grouping columns and collapsed groups
  grouping: TableGrouping<T>
}

// ---- grouping ---------------------------------------------------------------

// header row of a group in the flat list QTable shows
export interface GroupHeader {
  __group: true
  // unique path, e.g. "store=Filiale Graz/status=Online/"
  key: string
  // 0 = outermost grouping column
  level: number
  column: string
  // display value of the group (what the cells show)
  label: string
  // data rows in the group (including its sub-groups)
  count: number
  // totals of the summed columns (`groupSums`), by column name
  sums: Record<string, number>
  // server pagination: header repeated at the top of a page, the group
  // started on an earlier page
  continued?: boolean
}

// local grouping: the header also carries the group's rows
export interface GroupRow<T> extends GroupHeader {
  rows: T[]
}

export type GroupedRow<T> = T | GroupRow<T>

export function isGroupRow<R extends object>(
  row: R
): row is Extract<R, GroupHeader> {
  return (row as Partial<GroupHeader>).__group === true
}

export interface TableGrouping<T extends Record<string, any>> {
  // grouping columns, outermost first
  groupBy: Ref<string[]>
  isGroupable: (name: string) => boolean
  // adds the column as innermost level, or removes it
  toggleGroupBy: (name: string) => void
  // collapsed groups: all expanded (or with allCollapsed all collapsed)
  // except the `toggled` ones – "collapse all" needs no list of all
  // groups, which a server-paged table does not have
  allCollapsed: Ref<boolean>
  toggled: Ref<string[]>
  isCollapsed: (key: string) => boolean
  toggleCollapsed: (key: string) => void
  expandAll: () => void
  collapseAll: () => void
  // local rows (in view order) → group rows + data rows, collapsed
  // groups hidden
  group: (rows: readonly T[]) => GroupedRow<T>[]
}

export interface TableView<
  T extends Record<string, any>
> extends TableViewState<T> {
  // source rows filtered and sorted (grouping columns first)
  rows: ComputedRef<T[]>
  values: (name: string) => FilterValue[]
}

// ---- sorting / filtering of rows (used by the local view and by servers) -

function rawValue<T extends Record<string, any>>(
  col: QTableColumn<T>,
  row: T
): unknown {
  return typeof col.field === 'function'
    ? col.field(row)
    : row[col.field as string]
}

export function displayValue<T extends Record<string, any>>(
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

// rows passing all filters, except the one of column `skip`
export function filterRows<T extends Record<string, any>>(
  rows: readonly T[],
  columns: readonly QTableColumn<T>[],
  filters: ColumnFilters,
  skip?: string
): T[] {
  const active = Object.entries(filters)
    .filter(([name]) => name !== skip)
    .map(([name, selected]) => ({
      col: columns.find(c => c.name === name),
      selected: new Set(selected)
    }))
  return rows.filter(row =>
    active.every(
      ({ col, selected }) => !col || selected.has(displayValue(col, row))
    )
  )
}

export function sortRows<T extends Record<string, any>>(
  rows: readonly T[],
  columns: readonly QTableColumn<T>[],
  sortBy: readonly SortLevel[]
): T[] {
  const levels = sortBy
    .map(level => ({
      col: columns.find(c => c.name === level.name),
      dir: level.descending
    }))
    .filter(
      (l): l is { col: QTableColumn<T>; dir: boolean } => l.col !== undefined
    )
  // Array.prototype.sort is stable: equal rows keep the source order
  return [...rows].sort((a, b) => {
    for (const { col, dir } of levels) {
      const result = compareBy(col, a, b)
      if (result !== 0) return dir ? -result : result
    }
    return 0
  })
}

// distinct display values of a column with counts, in the column's order;
// `selected` values without rows stay in the list (count 0), so they can
// be deselected
export function columnValues<T extends Record<string, any>>(
  rows: readonly T[],
  col: QTableColumn<T>,
  selected: readonly string[] = []
): FilterValue[] {
  // one representative row per value, to sort the values like the column
  const found = new Map<string, { row: T | undefined; count: number }>()
  for (const row of rows) {
    const label = displayValue(col, row)
    const entry = found.get(label)
    if (entry) entry.count++
    else found.set(label, { row, count: 1 })
  }
  for (const label of selected) {
    if (!found.has(label)) found.set(label, { row: undefined, count: 0 })
  }
  return [...found.entries()]
    .sort(([la, a], [lb, b]) =>
      a.row === undefined || b.row === undefined
        ? collator.compare(la, lb)
        : compareBy(col, a.row, b.row) || collator.compare(la, lb)
    )
    .map(([label, { count }]) => ({ label, count }))
}

// ---- the view -------------------------------------------------------------

// sorting / filter state without rows (server-side pagination); `values`
// gets the column and the filters of the other columns
export function createTableViewState<T extends Record<string, any>>(options: {
  columns: QTableColumn<T>[]
  // column names with a filter menu
  filterable?: readonly string[]
  sortBy?: SortLevel[]
  // column names to group by, and numeric columns totalled per group
  // (local grouping; with a server, the server totals)
  groupable?: readonly string[]
  groupSums?: readonly string[]
  values: (
    name: string,
    otherFilters: ColumnFilters
  ) => FilterValue[] | Promise<FilterValue[]>
}): TableViewState<T> {
  const byName = new Map(options.columns.map(c => [c.name, c]))
  const sortable = new Set(
    options.columns.filter(c => c.sortable).map(c => c.name)
  )
  const filterable = new Set(options.filterable ?? [])

  const sortBy = ref<SortLevel[]>(options.sortBy ?? [])
  const filters = ref<ColumnFilters>({})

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

  function setFilter(name: string, selected: readonly string[] | null) {
    const { [name]: _removed, ...rest } = filters.value
    filters.value =
      selected === null ? rest : { ...rest, [name]: [...selected] }
  }

  return {
    columns: options.columns.map(c => ({ ...c, sortable: false })),
    sortBy,
    filters,
    column: name => byName.get(name),
    isSortable: name => sortable.has(name),
    isFilterable: name => filterable.has(name),
    toggleSort,
    setSort,
    sortLevel,
    values: name => {
      const { [name]: _own, ...others } = filters.value
      return options.values(name, others)
    },
    setFilter,
    clearFilters: () => {
      filters.value = {}
    },
    clearSort: () => {
      sortBy.value = []
    },
    grouping: createGrouping(
      options.columns,
      options.groupable ?? [],
      options.groupSums ?? []
    )
  }
}

// rows sorted by the grouping columns first (in their sort direction, if
// sorted), then by the other sort levels – consecutive rows of a group
export function groupedSortOrder(
  groupBy: readonly string[],
  sortBy: readonly SortLevel[]
): SortLevel[] {
  return [
    ...groupBy.map(name => ({
      name,
      descending: sortBy.find(l => l.name === name)?.descending ?? false
    })),
    ...sortBy.filter(l => !groupBy.includes(l.name))
  ]
}

// sorted rows (groupedSortOrder) → flat list of group headers and data
// rows; rows of collapsed groups are left out (their header stays)
export function groupRows<T extends Record<string, any>>(
  rows: readonly T[],
  columns: readonly QTableColumn<T>[],
  groupBy: readonly string[],
  options: {
    isCollapsed?: (key: string) => boolean
    // numeric columns to total per group
    sums?: readonly string[]
  } = {}
): GroupedRow<T>[] {
  const out: GroupedRow<T>[] = []
  const sumCols = (options.sums ?? [])
    .map(name => columns.find(c => c.name === name))
    .filter((c): c is QTableColumn<T> => c !== undefined)

  function build(list: readonly T[], level: number, prefix: string) {
    const col = columns.find(c => c.name === groupBy[level])
    if (!col) {
      out.push(...list)
      return
    }
    let start = 0
    while (start < list.length) {
      const label = displayValue(col, list[start] as T)
      let end = start + 1
      while (end < list.length && displayValue(col, list[end] as T) === label) {
        end++
      }
      const slice = list.slice(start, end)
      const key = `${prefix}${col.name}=${label}/`
      const sums: Record<string, number> = {}
      for (const c of sumCols) {
        sums[c.name] = slice.reduce((sum, row) => {
          const value = rawValue(c, row)
          return typeof value === 'number' ? sum + value : sum
        }, 0)
      }
      out.push({
        __group: true,
        key,
        level,
        column: col.name,
        label,
        count: slice.length,
        sums,
        rows: slice
      })
      if (options.isCollapsed?.(key) !== true) build(slice, level + 1, key)
      start = end
    }
  }

  build(rows, 0, '')
  return out
}

function createGrouping<T extends Record<string, any>>(
  columns: readonly QTableColumn<T>[],
  groupable: readonly string[],
  sums: readonly string[]
): TableGrouping<T> {
  const allowed = new Set(groupable)
  const groupBy = ref<string[]>([])
  const allCollapsed = ref(false)
  const toggled = ref<string[]>([])

  const expandAll = () => {
    allCollapsed.value = false
    toggled.value = []
  }
  // a new grouping starts expanded
  watch(groupBy, expandAll)

  const isCollapsed = (key: string) =>
    allCollapsed.value !== toggled.value.includes(key)

  return {
    groupBy,
    isGroupable: name => allowed.has(name),
    toggleGroupBy: name => {
      groupBy.value = groupBy.value.includes(name)
        ? groupBy.value.filter(n => n !== name)
        : [...groupBy.value, name]
    },
    allCollapsed,
    toggled,
    isCollapsed,
    toggleCollapsed: key => {
      toggled.value = toggled.value.includes(key)
        ? toggled.value.filter(k => k !== key)
        : [...toggled.value, key]
    },
    expandAll,
    collapseAll: () => {
      allCollapsed.value = true
      toggled.value = []
    },
    group: rows =>
      groupRows(rows, columns, groupBy.value, { isCollapsed, sums })
  }
}

// local data: the view sorts, filters and groups the rows itself
export function createTableView<T extends Record<string, any>>(options: {
  columns: QTableColumn<T>[]
  rows: () => readonly T[]
  filterable?: readonly string[]
  // column names to group by, and numeric columns totalled per group
  groupable?: readonly string[]
  groupSums?: readonly string[]
  sortBy?: SortLevel[]
}): TableView<T> {
  const { columns } = options
  const values = (name: string): FilterValue[] => {
    const col = columns.find(c => c.name === name)
    return col
      ? columnValues(
          filterRows(options.rows(), columns, state.filters.value, name),
          col,
          state.filters.value[name]
        )
      : []
  }
  const state = createTableViewState<T>({ ...options, values })

  const rows = computed(() =>
    sortRows(
      filterRows(options.rows(), columns, state.filters.value),
      columns,
      groupedSortOrder(state.grouping.groupBy.value, state.sortBy.value)
    )
  )

  return { ...state, rows, values }
}
