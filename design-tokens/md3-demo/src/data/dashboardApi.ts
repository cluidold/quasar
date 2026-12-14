// Fictitious backend for "Dashboard 2": companies, company statistics and
// the dashboard info of a company. Stands in for the generated API clients
// (getDashboardInfo, loadCompanies, loadCompanyInfo) of a real app.
// Deterministic data per company, each call with a short network delay.

export interface Company {
  id: number
  displayName: string
}

export interface CompanyStats {
  nrOfStores: number
  nrOfUsers: number
  nrOfUsersDisabled: number
  nrOfRoles: number
}

export interface RolloutState {
  version: string
  label: string
  done: number
  total: number
}

export interface ConfigEntryChange {
  id: number
  name: string
  value: string
  changedBy: string
  changedAt: string
}

export interface DashboardInfo {
  companyId: number
  clients: { online: number; updatePending: number; offline: number }
  events: { info: number; warning: number; error: number; days: number }
  rollouts: RolloutState[]
  configEntries: ConfigEntryChange[]
}

const COMPANIES: Company[] = [
  { id: 1, displayName: 'Demo-Unternehmen' },
  { id: 2, displayName: 'Alpenmarkt GmbH' },
  { id: 3, displayName: 'Donau Handels AG' },
  { id: 4, displayName: 'Nordlicht Retail KG' },
  { id: 5, displayName: 'Testfirma (ohne Daten)' },
  { id: 6, displayName: 'Testfirma (Statistik-Fehler)' }
]

const delay = (ms: number) => new Promise(resolve => setTimeout(resolve, ms))
// deterministic "random" numbers per company
const pick = (seed: number, min: number, max: number) =>
  min + ((seed * 7919) % (max - min + 1))

export async function fetchCompanies(): Promise<Company[]> {
  await delay(500)
  return COMPANIES.map(c => ({ ...c }))
}

export async function fetchCompanyStats(
  companyId: number
): Promise<CompanyStats> {
  await delay(400 + companyId * 60)
  if (companyId === 6) throw new Error('IDP nicht erreichbar')
  if (companyId === 5) {
    return { nrOfStores: 0, nrOfUsers: 0, nrOfUsersDisabled: 0, nrOfRoles: 0 }
  }
  return {
    nrOfStores: pick(companyId, 40, 2700),
    nrOfUsers: pick(companyId + 3, 300, 7400),
    nrOfUsersDisabled: pick(companyId + 5, 10, 950),
    nrOfRoles: pick(companyId + 1, 8, 40)
  }
}

export async function fetchDashboardInfo(
  companyId: number,
  eventDays: number
): Promise<DashboardInfo> {
  await delay(700 + companyId * 80)
  if (companyId === 5) {
    return {
      companyId,
      clients: { online: 0, updatePending: 0, offline: 0 },
      events: { info: 0, warning: 0, error: 0, days: eventDays },
      rollouts: [],
      configEntries: []
    }
  }
  const clients = pick(companyId, 12, 80)
  const offline = pick(companyId + 2, 0, 6)
  const updatePending = pick(companyId + 4, 0, 10)
  return {
    companyId,
    clients: {
      online: clients - offline - updatePending,
      updatePending,
      offline
    },
    events: {
      info: pick(companyId + 1, 10, 60),
      warning: pick(companyId + 2, 0, 20),
      error: pick(companyId + 3, 0, 8),
      days: eventDays
    },
    rollouts: [
      { version: '4.0.1', label: 'Pilotfilialen', done: 6, total: 6 },
      {
        version: '4.0.1',
        label: 'Region Ost',
        done: pick(companyId, 2, 14),
        total: 14
      },
      {
        version: '4.0.1',
        label: 'Region West',
        done: pick(companyId + 1, 0, 11),
        total: 11
      }
    ],
    configEntries: [
      {
        id: 1,
        name: 'Bondrucker.Logo',
        value: 'logo_2026.png',
        changedBy: 'Admin',
        changedAt: '10:12'
      },
      {
        id: 2,
        name: 'Kasse.AutoLogoutMin',
        value: String(pick(companyId, 5, 30)),
        changedBy: 'ConfigEditor',
        changedAt: '09:47'
      },
      {
        id: 3,
        name: 'Zahlung.Terminal.Timeout',
        value: '45',
        changedBy: 'Admin',
        changedAt: 'Gestern'
      },
      {
        id: 4,
        name: 'Promotion.Weihnachten',
        value: 'aktiv',
        changedBy: 'Marketing',
        changedAt: 'Gestern'
      }
    ]
  }
}
