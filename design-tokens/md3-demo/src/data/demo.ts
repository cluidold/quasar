// Fictitious sample data for the demo pages. Deterministic (no Math.random)
// so screenshots stay comparable between runs.

export type ClientStatus = 'online' | 'offline' | 'warning'

export interface Client {
  id: string
  name: string
  store: string
  country: string
  ip: string
  version: string
  status: ClientStatus
  lastSeen: string
  receiptsToday: number
}

export interface EventEntry {
  id: number
  time: string
  severity: 'info' | 'warning' | 'error'
  title: string
  source: string
}

export interface Role {
  id: number
  name: string
  description: string
  code: string
  product: string
  isDefault: boolean
}

export interface ConfigValue {
  id: number
  name: string
  value: string
  distribution: 'Global' | 'Spezial' | 'Entwurf'
  tags: string
  validFrom: string
  validTo: string
  sort: number
}

export interface TreeNode {
  id: string
  label: string
  icon?: string
  children?: TreeNode[]
}

const STORES = [
  ['AT', 'Wien Mitte'],
  ['AT', 'Graz Annenstraße'],
  ['AT', 'Linz Landstraße'],
  ['DE', 'München Marienplatz'],
  ['DE', 'Berlin Alexanderplatz'],
  ['DE', 'Hamburg Mönckebergstraße'],
  ['HU', 'Budapest Váci utca'],
  ['SI', 'Ljubljana Čopova'],
  ['TR', 'İstanbul İstiklal']
] as const

const STATUS_CYCLE: ClientStatus[] = [
  'online',
  'online',
  'online',
  'warning',
  'online',
  'offline',
  'online',
  'online',
  'online',
  'offline',
  'online'
]

export const clients: Client[] = Array.from({ length: 36 }, (_, i) => {
  const [country, store] = STORES[i % STORES.length] ?? STORES[0]
  const status = STATUS_CYCLE[i % STATUS_CYCLE.length] ?? 'online'
  const register = Math.floor(i / STORES.length) + 1
  return {
    id: `${country}-${String(100 + i).padStart(4, '0')}`,
    name: `Kasse ${register}`,
    store,
    country,
    ip: `10.${20 + (i % STORES.length)}.${register}.${10 + i}`,
    version: i % 5 === 0 ? '4.0.0' : i % 3 === 0 ? '3.9.2' : '4.0.1',
    status,
    lastSeen:
      status === 'offline'
        ? `vor ${2 + (i % 5)} Std.`
        : `vor ${1 + (i % 4)} Min.`,
    receiptsToday: status === 'offline' ? 0 : 40 + ((i * 37) % 160)
  }
})

export const events: EventEntry[] = [
  {
    id: 1,
    time: '10:24',
    severity: 'error',
    title: 'Kasse 2 nicht erreichbar',
    source: 'Hamburg Mönckebergstraße'
  },
  {
    id: 2,
    time: '10:02',
    severity: 'warning',
    title: 'Bondrucker: Papier fast leer',
    source: 'Wien Mitte · Kasse 1'
  },
  {
    id: 3,
    time: '09:41',
    severity: 'info',
    title: 'Software 4.0.1 verteilt',
    source: '12 Kassen'
  },
  {
    id: 4,
    time: '09:15',
    severity: 'info',
    title: 'Tagesabschluss importiert',
    source: 'München Marienplatz'
  },
  {
    id: 5,
    time: '08:58',
    severity: 'warning',
    title: 'Zeitabweichung > 2 Min.',
    source: 'Budapest Váci utca · Kasse 3'
  },
  {
    id: 6,
    time: '08:30',
    severity: 'error',
    title: 'Zahlungsterminal Timeout',
    source: 'Graz Annenstraße · Kasse 2'
  },
  {
    id: 7,
    time: 'Gestern',
    severity: 'info',
    title: 'Neue Promotion aktiviert',
    source: 'Alle Filialen AT'
  }
]

// receipts per weekday, last 7 days
export const receiptsPerDay = [
  { label: 'Mo', value: 8420 },
  { label: 'Di', value: 7980 },
  { label: 'Mi', value: 8710 },
  { label: 'Do', value: 9120 },
  { label: 'Fr', value: 11840 },
  { label: 'Sa', value: 13260 },
  { label: 'So', value: 2140 }
]

export const rollout = [
  { version: '4.0.1', label: 'Pilotfilialen', done: 12, total: 12 },
  { version: '4.0.1', label: 'Österreich', done: 9, total: 14 },
  { version: '4.0.1', label: 'Deutschland', done: 4, total: 11 },
  { version: '4.0.0', label: 'Ungarn, Slowenien, Türkei', done: 7, total: 7 }
]

const ROLE_ROWS: [string, string, string, string, boolean][] = [
  ['Admin', 'Administrator', '', 'Cockpit', false],
  ['Allgemein', 'Allgemeine Funktionen für das Cockpit', '', 'Cockpit', true],
  ['AreaManager', 'Gebietsleitung', '-3', 'POS', false],
  [
    'ConfigEditor',
    'Änderungen der Konfigurationsparameter Kasse und BOS',
    '',
    'Cockpit',
    false
  ],
  ['CustomTextEditor', 'Kundenspezifische Texte pflegen', '', 'Cockpit', false],
  ['Dashboard', 'Anzeige des Dashboards', '', 'Cockpit', false],
  ['DeputyManager', 'Stellvertretende Filialleitung', '-65571', 'POS', false],
  [
    'Identity Manager',
    'Anlage / Ändern Filiale und Benutzer',
    '',
    'Cockpit',
    false
  ],
  ['LayoutEditor', 'Anlage und Änderung von Layouts', '', 'Cockpit', false],
  ['Lizenz-Admin', 'Lizenzen verwalten', '', 'LicenseService', false],
  [
    'Medienverwaltung',
    'Anlage und Verwaltung von Medien',
    'Medien',
    'Cockpit',
    false
  ],
  ['NTAK Editor', 'Pflege NTAK-Mapping (HU)', '', 'Cockpit', false],
  ['POS-Config', 'Kassenkonfiguration lesen', '', 'POS', false],
  ['ProfileManagement', 'Benutzerprofile', '', 'Account', false],
  ['RoleManagement', 'Rollen und Rechte', '', 'Account', false],
  ['SalesExpert', 'Verkauf', '-524291', 'POS', true],
  ['ShopManager', 'Filialleitung', '-35', 'POS', false],
  ['StockClerk', 'Warenannahme und Inventur', '-12', 'POS', false],
  ['Support', 'Lesender Zugriff für den Support', '', 'Cockpit', false],
  ['Trainee', 'Kasse im Schulungsmodus', '-1', 'POS', false],
  ['VoucherAdmin', 'Gutscheinverwaltung', '', 'Cockpit', false],
  ['Auditor', 'Revision, nur lesend', '', 'Cockpit', false],
  ['Cashier', 'Kassierer', '-2', 'POS', true],
  ['RefundManager', 'Retouren freigeben', '-40', 'POS', false],
  ['PriceManager', 'Preisänderungen', '-41', 'POS', false],
  ['ReportViewer', 'Berichte ansehen', '', 'Cockpit', false],
  ['ApiClient', 'Technischer Zugang für Schnittstellen', '', 'Account', false],
  ['EventManager', 'Ereignisse und Benachrichtigungen', '', 'Cockpit', false]
]

export const roles: Role[] = ROLE_ROWS.map(
  ([name, description, code, product, isDefault], i) => ({
    id: i + 1,
    name,
    description,
    code,
    product,
    isDefault
  })
)

export const structureTree: TreeNode[] = [
  {
    id: 'root',
    label: 'Struktur',
    icon: 'account_tree',
    children: ['AT', 'DE', 'HU', 'SI', 'TR'].map(country => ({
      id: country,
      label: `Land ${country}`,
      icon: 'flag',
      children: STORES.filter(([c]) => c === country).map(([, store]) => ({
        id: `${country}/${store}`,
        label: store,
        icon: 'store'
      }))
    }))
  }
]

const CONFIG_SECTIONS: [string, string[]][] = [
  ['Autologoff', ['Timeout', 'Warnung']],
  ['Bonsuche', ['Url', 'Seitengröße', 'Zeitraum']],
  ['Cockpit', ['Sprache', 'Startseite']],
  ['Kassa', ['Bondrucker', 'Schublade', 'Kundendisplay', 'Waage']],
  ['MicroServices', ['Gateway', 'Auth', 'Logging']],
  ['Selfcheckout', ['Modus', 'Kamera', 'Hilfe-Ruf']],
  ['Zahlung', ['Terminal', 'Bar', 'Gutschein', 'Rundung']]
]

export const configTree: TreeNode[] = [
  {
    id: 'cfg',
    label: 'hm3',
    icon: 'folder',
    children: CONFIG_SECTIONS.map(([section, keys]) => ({
      id: section,
      label: section,
      icon: 'folder',
      children: keys.map(key => ({
        id: `${section}/${key}`,
        label: key,
        icon: 'tune'
      }))
    }))
  }
]

const HOSTS = ['bonsearch', 'srv-test', 'rs-api', 'rsv', 'bonsearch-2']

export const configValues: ConfigValue[] = Array.from(
  { length: 24 },
  (_, i) => ({
    id: i + 1,
    name: 'Url',
    value: `https://${HOSTS[i % HOSTS.length]}:8314/ReceiptSearchApi`,
    distribution: i % 4 === 1 ? 'Global' : i % 7 === 3 ? 'Entwurf' : 'Spezial',
    tags: i % 3 === 0 ? 'AT, Pilot' : i % 3 === 1 ? 'DE' : '',
    validFrom: i % 2 === 0 ? `0${1 + (i % 9)}.01.2026` : '',
    validTo: i % 5 === 0 ? '31.12.2026' : '',
    sort: (i + 1) * 2
  })
)

// ---- client details (master-detail demo) -----------------------------------

export interface ClientFile {
  name: string
  size: string
}

export interface HistoryEntry {
  id: number
  type: string
  date: string
  applied: boolean
  uploaded: boolean
  tagged: boolean
  assignedBy: string
  overriddenBy: string
}

const pad = (n: number) => String(n).padStart(2, '0')

// configuration backups of a client, newest last
export function configFiles(client: Client): ClientFile[] {
  const seed = client.ip.length + client.receiptsToday
  return Array.from({ length: 28 }, (_, i) => {
    const month = 1 + ((i * 5 + seed) % 12)
    const day = 1 + ((i * 7 + seed) % 28)
    const hour = 7 + (i % 11)
    const minute = (i * 13 + seed) % 60
    return {
      name: `customer.xml_backup_${2024 + Math.floor(i / 12)}_${pad(month)}_${pad(day)}_${pad(hour)}_${pad(minute)}`,
      size: `${(1.8 + ((i * 3) % 9) / 100).toFixed(2).replace('.', ',')} KB`
    }
  })
}

// configuration history of a client, newest first
export function clientHistory(client: Client): HistoryEntry[] {
  const offset = client.receiptsToday % 7
  return Array.from({ length: 64 }, (_, i) => {
    const isCockpit = (i + offset) % 4 === 1
    const day = 3 - Math.floor(i / 22)
    const minutes = 15 * 60 + 30 - i * 17
    return {
      id: i + 1,
      type: isCockpit
        ? 'cockpit.xml'
        : i % 9 === 4
          ? 'customer.xml'
          : 'Unbekannt',
      date: `${pad(day)}.12.2026 · ${pad(Math.floor((((minutes % 1440) + 1440) % 1440) / 60))}:${pad(((minutes % 60) + 60) % 60)}`,
      applied: isCockpit,
      uploaded: i % 5 === 0,
      tagged: true,
      assignedBy: isCockpit ? 'Sysadmin' : '',
      overriddenBy: isCockpit && i % 3 === 0 ? 'api-key' : ''
    }
  })
}

// status colors are reserved for states and always shown with icon + label
export const CLIENT_STATUS: Record<
  ClientStatus,
  { icon: string; color: string; label: string }
> = {
  online: { icon: 'check_circle', color: 'positive', label: 'Online' },
  warning: { icon: 'warning', color: 'warning', label: 'Warnung' },
  offline: { icon: 'error', color: 'negative', label: 'Offline' }
}
