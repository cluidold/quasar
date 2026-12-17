// Columns, sorting and filters of the client list (Kassen). Module level,
// so they stay while the user looks at a client and comes back; the detail
// page steps through the clients in this order (prev / next).

import type { QTableColumn } from 'quasar'

import { createTableView } from '@/composables/useTableView'
import { CLIENT_STATUS, clients } from '@/data/demo'
import type { Client, ClientStatus } from '@/data/demo'

// "vor 3 Min." / "vor 2 Std." → minutes, to sort by time
function minutesAgo(value: string) {
  const match = /(\d+)\s*(Min|Std)/.exec(value)
  if (!match) return Number.MAX_SAFE_INTEGER
  return Number(match[1]) * (match[2] === 'Std' ? 60 : 1)
}

export const clientColumns: QTableColumn<Client>[] = [
  {
    name: 'status',
    label: 'Status',
    field: 'status',
    align: 'left',
    sortable: true,
    format: (value: ClientStatus) => CLIENT_STATUS[value].label,
    // online, warning, offline (not alphabetical)
    sort: (a: ClientStatus, b: ClientStatus) =>
      Object.keys(CLIENT_STATUS).indexOf(a) -
      Object.keys(CLIENT_STATUS).indexOf(b)
  },
  {
    name: 'id',
    label: 'Kassen-ID',
    field: 'id',
    align: 'left',
    sortable: true
  },
  {
    name: 'store',
    label: 'Filiale',
    field: 'store',
    align: 'left',
    sortable: true
  },
  {
    name: 'name',
    label: 'Kasse',
    field: 'name',
    align: 'left',
    sortable: true
  },
  { name: 'ip', label: 'IP-Adresse', field: 'ip', align: 'left' },
  {
    name: 'version',
    label: 'Software',
    field: 'version',
    align: 'left',
    sortable: true
  },
  {
    name: 'receiptsToday',
    label: 'Belege heute',
    field: 'receiptsToday',
    align: 'right',
    sortable: true
  },
  {
    name: 'lastSeen',
    label: 'Zuletzt gesehen',
    field: 'lastSeen',
    align: 'left',
    sortable: true,
    sort: (a: string, b: string) => minutesAgo(a) - minutesAgo(b)
  },
  { name: 'open', label: '', field: 'id', align: 'right' }
]

export const clientListView = createTableView<Client>({
  columns: clientColumns,
  rows: () => clients,
  filterable: ['status', 'store', 'name', 'version', 'lastSeen'],
  groupable: ['status', 'store', 'name', 'version'],
  groupSums: ['receiptsToday']
})
