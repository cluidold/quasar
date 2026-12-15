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

import { columnValues, filterRows, sortRows } from '@/composables/useTableView'
import type {
  ColumnFilters,
  FilterValue,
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
}

export interface PagedResult<T> {
  rows: T[]
  // all rows matching search and filters (QTable: pagination.rowsNumber)
  total: number
}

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
): Promise<PagedResult<Client>> {
  await networkDelay(signal)
  const found = sortRows(
    filterRows(
      clients.filter(c => matches(c, request.search)),
      clientColumns,
      request.filters
    ),
    clientColumns,
    request.sortBy
  )
  const start = (request.page - 1) * request.rowsPerPage
  return {
    rows:
      request.rowsPerPage === 0
        ? found
        : found.slice(start, start + request.rowsPerPage),
    total: found.length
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
