// Shared data of "Dashboard 2": the company selection and everything that
// is loaded for the selected company. The page calls
// `provideDashboardData()` once; every widget inside it (wherever the grid
// places it) calls `useDashboardData()` and reads what it needs.
//
// Why not props and emits as in a hand-written row of widgets: in the grid
// the widgets are rendered in a v-for over the layout, so there is no place
// to wire `@dashboard-info-loaded` of one widget to `:chart-data` of another.
// The data flow lives here instead; the widgets only show it.
//
//   page ── provideDashboardData() ── loads companies, then per company:
//    │                                 dashboard info + company stats
//    ├─ CompaniesWidget   selectCompany(), reload()
//    ├─ ClientsWidget     info.clients
//    ├─ EventsWidget      info.events
//    └─ …                 info.rollouts, info.configEntries, …

import { inject, onMounted, provide, ref } from 'vue'
import type { InjectionKey, Ref } from 'vue'
import { Notify } from 'quasar'

import {
  fetchCompanies,
  fetchCompanyStats,
  fetchDashboardInfo
} from '@/data/dashboardApi'
import type { Company, CompanyStats, DashboardInfo } from '@/data/dashboardApi'

const EVENT_DAYS = 7
const COMPANY_KEY = 'md3-demo:dashboard2-company'

export interface DashboardData {
  companies: Readonly<Ref<Company[]>>
  selectedCompany: Readonly<Ref<Company | null>>
  // null: not loaded (yet) or failed; each source on its own
  info: Readonly<Ref<DashboardInfo | null>>
  stats: Readonly<Ref<CompanyStats | null>>
  companiesLoading: Readonly<Ref<boolean>>
  // dashboard info and stats of the selected company
  dataLoading: Readonly<Ref<boolean>>
  selectCompany: (company: Company | null) => Promise<void>
  // reloads the companies and then the data of the selected company
  reload: () => Promise<void>
}

const KEY: InjectionKey<DashboardData> = Symbol('dashboard-data')

const errorText = (error: unknown) =>
  error instanceof Error ? error.message : String(error)

function storedCompanyId(): number | null {
  try {
    const id = Number(localStorage.getItem(COMPANY_KEY))
    return Number.isInteger(id) && id > 0 ? id : null
  } catch {
    return null
  }
}

function storeCompanyId(id: number) {
  try {
    localStorage.setItem(COMPANY_KEY, String(id))
  } catch {
    // not persisted, still applied
  }
}

export function provideDashboardData(): DashboardData {
  const companies = ref<Company[]>([])
  const selectedCompany = ref<Company | null>(null)
  const info = ref<DashboardInfo | null>(null)
  const stats = ref<CompanyStats | null>(null)
  const companiesLoading = ref(false)
  // true from the start: the widgets show a spinner, not "no data", until
  // the first company is loaded
  const dataLoading = ref(true)

  // only the most recent company selection may update the widgets
  let requestId = 0

  async function loadCompanyData(): Promise<void> {
    const company = selectedCompany.value
    const id = ++requestId
    if (!company) {
      info.value = null
      stats.value = null
      dataLoading.value = false
      return
    }
    storeCompanyId(company.id)
    dataLoading.value = true

    // independent sources: one failing must not hide the other
    const [infoResult, statsResult] = await Promise.allSettled([
      fetchDashboardInfo(company.id, EVENT_DAYS),
      fetchCompanyStats(company.id)
    ])
    if (id !== requestId) return // superseded by a newer selection

    info.value = infoResult.status === 'fulfilled' ? infoResult.value : null
    stats.value = statsResult.status === 'fulfilled' ? statsResult.value : null
    for (const result of [infoResult, statsResult]) {
      if (result.status === 'rejected') {
        Notify.create({
          type: 'negative',
          message: `Laden fehlgeschlagen: ${errorText(result.reason)}`
        })
      }
    }
    dataLoading.value = false
  }

  async function loadCompanies(): Promise<void> {
    companiesLoading.value = true
    dataLoading.value = true
    try {
      companies.value = await fetchCompanies()
    } catch (error) {
      companies.value = []
      Notify.create({
        type: 'negative',
        message: `Unternehmen konnten nicht geladen werden: ${errorText(error)}`
      })
    } finally {
      companiesLoading.value = false
    }

    // keep the current selection, else the last one, else a single company;
    // the demo falls back to the first company so it never starts empty
    const wanted = selectedCompany.value?.id ?? storedCompanyId()
    selectedCompany.value =
      companies.value.find(c => c.id === wanted) ?? companies.value[0] ?? null

    await loadCompanyData()
  }

  async function selectCompany(company: Company | null): Promise<void> {
    selectedCompany.value = company
    await loadCompanyData()
  }

  onMounted(loadCompanies)

  const data: DashboardData = {
    companies,
    selectedCompany,
    info,
    stats,
    companiesLoading,
    dataLoading,
    selectCompany,
    reload: loadCompanies
  }
  provide(KEY, data)
  return data
}

export function useDashboardData(): DashboardData {
  const data = inject(KEY)
  if (!data) {
    throw new Error(
      'useDashboardData() needs provideDashboardData() in a parent (the dashboard page)'
    )
  }
  return data
}
