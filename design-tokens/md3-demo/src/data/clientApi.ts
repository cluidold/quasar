// Fictitious backend for the server-side client list ("Kassen (Server)").
// Stands in for generated API clients: one page of clients, sorted and
// filtered on the "server", and the values of a column for the filter
// menu. Each call takes a random network delay and can be cancelled with
// an AbortSignal, like a fetch / axios request.
//
// A real backend gets the same parameters, e.g. as query string:
//   GET /clients?page=2&rowsPerPage=25&search=wien
//       &sortBy=store,-receiptsToday            (- = descending)
//       &filter[status]=Warnung&filter[status]=Offline
//   GET /clients/columns/version/values?filter[status]=Offline&search=wien
//
// Grouped (groupBy=store,status&collapsed=all|none&toggled=<keys>), the
// server returns a page of a flat list: group headers (with count and
// sums over ALL matching clients) and the clients of expanded groups. A
// page that starts inside a group repeats its headers (`continued`).

import {
  columnValues,
  filterRows,
  groupRows,
  groupedSortOrder,
  isGroupRow,
  sortRows
} from '@/composables/useTableView'
import type {
  ColumnFilters,
  FilterValue,
  GroupHeader,
  SortLevel
} from '@/composables/useTableView'
import { clientColumns } from '@/composables/useClientListView'
import { clients } from '@/data/demo'
import type { Client } from '@/data/demo'

export interface ClientPageRequest {
  page: number
  // 0 = all rows
  rowsPerPage: number
  sortBy: SortLevel[]
  filters: ColumnFilters
  search: string
  // grouping columns, outermost first ([] = not grouped)
  groupBy: string[]
  // collapsed groups: all (or none) except the toggled keys
  collapsed: { all: boolean; toggled: string[] }
}

export interface PagedResult<T> {
  rows: T[]
  // all rows of the list (QTable: pagination.rowsNumber) – grouped:
  // group headers + visible clients
  total: number
  // clients matching search and filters
  clients: number
  // top-level groups (0 = not grouped)
  groups: number
}

export type ClientListRow = Client | GroupHeader

// 300–900 ms; rejects with an AbortError when the signal aborts
function networkDelay(signal?: AbortSignal): Promise<void> {
  return new Promise((resolve, reject) => {
    const abort = () => {
      clearTimeout(timer)
      reject(new DOMException('Request cancelled', 'AbortError'))
    }
    const timer = setTimeout(
      () => {
        signal?.removeEventListener('abort', abort)
        resolve()
      },
      300 + Math.random() * 600
    )
    if (signal?.aborted) abort()
    else signal?.addEventListener('abort', abort, { once: true })
  })
}

// free text search over the visible text columns
function matches(client: Client, search: string) {
  const text = search.trim().toLowerCase()
  return (
    !text ||
    [client.id, client.store, client.name, client.ip, client.version].some(v =>
      v.toLowerCase().includes(text)
    )
  )
}

export async function fetchClientsPaged(
  request: ClientPageRequest,
  signal?: AbortSignal
): Promise<PagedResult<ClientListRow>> {
  await networkDelay(signal)
  const found = sortRows(
    filterRows(
      clients.filter(c => matches(c, request.search)),
      clientColumns,
      request.filters
    ),
    clientColumns,
    groupedSortOrder(request.groupBy, request.sortBy)
  )
  const { all, toggled } = request.collapsed
  const list: ClientListRow[] = request.groupBy.length
    ? groupRows(found, clientColumns, request.groupBy, {
        isCollapsed: key => all !== toggled.includes(key),
        sums: ['receiptsToday']
      }).map(row => {
        if (!isGroupRow(row)) return row
        // the client gets the header only, not the group's rows
        const { rows: _rows, ...header } = row
        return header
      })
    : found
  const start = (request.page - 1) * request.rowsPerPage
  let rows =
    request.rowsPerPage === 0
      ? list
      : list.slice(start, start + request.rowsPerPage)

  // page starts inside a group: repeat the headers of its groups
  const first = rows[0]
  if (request.rowsPerPage !== 0 && start > 0 && first !== undefined) {
    const parents: GroupHeader[] = []
    let level = isGroupRow(first) ? first.level : request.groupBy.length
    for (let i = start - 1; i >= 0 && level > 0; i--) {
      const row = list[i]
      if (row !== undefined && isGroupRow(row) && row.level < level) {
        parents.unshift({ ...row, continued: true })
        level = row.level
      }
    }
    rows = [...parents, ...rows]
  }

  return {
    rows,
    total: list.length,
    clients: found.length,
    groups: list.filter(r => isGroupRow(r) && r.level === 0).length
  }
}

// values of a column among the clients matching the search and the
// filters of the other columns; `selected` values stay in the list
export async function fetchClientColumnValues(
  name: string,
  request: { filters: ColumnFilters; selected: string[]; search: string },
  signal?: AbortSignal
): Promise<FilterValue[]> {
  await networkDelay(signal)
  const col = clientColumns.find(c => c.name === name)
  if (!col) return []
  return columnValues(
    filterRows(
      clients.filter(c => matches(c, request.search)),
      clientColumns,
      request.filters
    ),
    col,
    request.selected
  )
}
