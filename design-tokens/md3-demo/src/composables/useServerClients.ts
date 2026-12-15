// Server-side client list ("Kassen (Server)"), shaped like a typical
// useClients() of an app: pagination, search, loading state, the loaded
// page and a cancellable load. Sorting and column filters live in a table
// view state (useTableView) and go to the server with every request.
//
// Module level, so search, sorting, filters and page stay while the user
// looks at a client and comes back.
//
//   const { isLoading, pagination, entities, view, onRequest, … } =
//     useServerClients()
//   <q-table v-model:pagination="pagination" :rows="entities"
//            :loading="isLoading" :columns="view.columns" @request="onRequest">
//     <template #header-cell="props">
//       <TableHeaderCell :cell="props" :view="view" />
//     </template>

import { ref, watch } from 'vue'
import { Notify } from 'quasar'
import type { QTableProps } from 'quasar'

import { createTableViewState } from '@/composables/useTableView'
import type { TableViewState } from '@/composables/useTableView'
import { clientColumns } from '@/composables/useClientListView'
import { fetchClientColumnValues, fetchClientsPaged } from '@/data/clientApi'
import type { Client } from '@/data/demo'

export const SERVER_LIST_PATH = '/kassen-server'

const isLoading = ref(false)
const searchQuery = ref('')
const entities = ref<Client[]>([])
// rowsNumber: all rows on the server → QTable shows "1–10 von 36" and
// switches to server mode (emits @request instead of paginating itself)
const pagination = ref({ page: 1, rowsPerPage: 10, rowsNumber: 0 })

// the filter menu asks the server for the values of a column, among the
// clients the search and the OTHER filters let through (like Excel)
const view: TableViewState<Client> = createTableViewState<Client>({
  columns: clientColumns,
  filterable: ['status', 'store', 'name', 'version', 'lastSeen'],
  values: (name, otherFilters) =>
    fetchClientColumnValues(name, {
      filters: otherFilters,
      selected: view.filters.value[name] ?? [],
      search: searchQuery.value
    })
})

// one request at a time: a new one cancels the previous one
let controller: AbortController | undefined

function cancelRequest() {
  controller?.abort()
  controller = undefined
  isLoading.value = false
}

async function loadClientsPaged() {
  controller?.abort()
  const current = new AbortController()
  controller = current
  isLoading.value = true
  try {
    const result = await fetchClientsPaged(
      {
        page: pagination.value.page,
        rowsPerPage: pagination.value.rowsPerPage,
        sortBy: view.sortBy.value,
        filters: view.filters.value,
        search: searchQuery.value
      },
      current.signal
    )
    entities.value = result.rows
    pagination.value.rowsNumber = result.total
  } catch (error) {
    if ((error as Error).name === 'AbortError') return
    Notify.create({
      message: 'Kassen konnten nicht geladen werden',
      icon: 'error'
    })
  } finally {
    if (controller === current) {
      controller = undefined
      isLoading.value = false
    }
  }
}

export function useServerClients() {
  // QTable reports page / rows per page changes (sorting is the view's)
  function onRequest(
    props: Parameters<NonNullable<QTableProps['onRequest']>>[0]
  ) {
    pagination.value.page = props.pagination.page ?? 1
    pagination.value.rowsPerPage = props.pagination.rowsPerPage ?? 10
  }

  // registered per page instance: no loading while the list is not shown
  watch(
    () => [pagination.value.page, pagination.value.rowsPerPage],
    () => void loadClientsPaged()
  )
  // other sorting, filters or search: back to page 1 and reload
  watch(
    [view.sortBy, view.filters, searchQuery],
    () => {
      if (pagination.value.page !== 1) pagination.value.page = 1
      else void loadClientsPaged()
    },
    { deep: true }
  )

  return {
    isLoading,
    searchQuery,
    entities,
    pagination,
    view,
    onRequest,
    loadClientsPaged,
    cancelRequest
  }
}

// the loaded page, for prev / next on the detail page
export const serverClientsPage = entities
