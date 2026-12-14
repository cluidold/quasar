// General settings: language and start page, stored in localStorage.
//
// - language: switches Quasar's language pack (table pagination, date
//   picker, editor, dialogs …) and <html lang>. The demo's own texts are
//   German only; an app with vue-i18n would switch its locale here too.
// - startPage: where the app opens when it is started on "/" (dashboard).
// - navigationStyle: groups in the expanded drawer as sections with a
//   label (new) or as expandable submenus (old). The rail is the same.

import { watch } from 'vue'
import { Lang } from 'quasar'
import type { Router } from 'vue-router'
import { START_LOCATION } from 'vue-router'

import { isGroup, navigation } from '@/data/navigation'
import type { NavLink } from '@/data/navigation'
import { storedSettings } from '@/composables/useStoredRef'

// typed as Lang.set() takes it (QuasarLanguage differs slightly under
// exactOptionalPropertyTypes)
type LangModule = { default: Parameters<typeof Lang.set>[0] }

export const LANGUAGES = [
  {
    value: 'de-DE',
    label: 'Deutsch',
    load: () => import('quasar/lang/de-DE.js') as Promise<LangModule>
  },
  {
    value: 'en-US',
    label: 'English',
    load: () => import('quasar/lang/en-US.js') as Promise<LangModule>
  },
  {
    value: 'hu',
    label: 'Magyar',
    load: () => import('quasar/lang/hu.js') as Promise<LangModule>
  },
  {
    value: 'sl',
    label: 'Slovenščina',
    load: () => import('quasar/lang/sl.js') as Promise<LangModule>
  },
  {
    value: 'tr',
    label: 'Türkçe',
    load: () => import('quasar/lang/tr.js') as Promise<LangModule>
  }
] as const

export type Language = (typeof LANGUAGES)[number]['value']

// every page of the navigation can be the start page
export const START_PAGES: NavLink[] = navigation.flatMap(entry =>
  isGroup(entry) ? entry.children : [entry]
)

export const NAVIGATION_STYLES = ['sections', 'submenus'] as const
export type NavigationStyle = (typeof NAVIGATION_STYLES)[number]

interface GeneralSettings {
  language: Language
  startPage: string
  navigationStyle: NavigationStyle
}

export const GENERAL_DEFAULTS: GeneralSettings = {
  language: 'de-DE',
  startPage: '/',
  navigationStyle: 'sections'
}

const { state, reset } = storedSettings<GeneralSettings>(
  'settings:general',
  GENERAL_DEFAULTS,
  {
    language: v => LANGUAGES.some(l => l.value === v),
    startPage: v => START_PAGES.some(p => p.to === v),
    navigationStyle: v => NAVIGATION_STYLES.some(s => s === v)
  }
)

async function applyLanguage(value: Language) {
  const entry = LANGUAGES.find(l => l.value === value) ?? LANGUAGES[0]
  const pack = await entry.load()
  // a newer choice may have finished first
  if (state.language === value) {
    Lang.set(pack.default)
    document.documentElement.lang = value
  }
}

// boot file: language before the first render, start page on app start
export async function installGeneralSettings(router: Router) {
  if (state.language !== 'de-DE') await applyLanguage(state.language)
  watch(
    () => state.language,
    value => {
      void applyLanguage(value)
    }
  )
  router.beforeEach((to, from) => {
    // only the very first navigation, and only when no page was asked for
    if (from === START_LOCATION && to.path === '/' && state.startPage !== '/') {
      return state.startPage
    }
    return true
  })
}

export function useGeneralSettings() {
  return { settings: state, reset }
}
