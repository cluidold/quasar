// Schema- und Dark-Mode-Umschaltung für Quasar-Apps (Composition API).
// Voraussetzung: schemes.css und theme-base.css sind geladen (siehe README).
//
//   const { scheme, schemes, setScheme, dark, toggleDark } = useColorScheme()

import { ref, watch } from 'vue'
import { useQuasar } from 'quasar'

export const SCHEMES = [
  { id: 'classic', label: 'Quasar Classic' },
  { id: 'ocean', label: 'Ocean' },
  { id: 'forest', label: 'Forest' },
  { id: 'berry', label: 'Berry' },
  { id: 'graphite', label: 'Graphite' },
  { id: 'gold', label: 'Noir Gold' }
]

const STORAGE_KEY = 'color-scheme'

function readStored () {
  try { return localStorage.getItem(STORAGE_KEY) }
  catch { return null } // privater Modus, SSR
}

// ein gemeinsamer Zustand für die ganze App
const scheme = ref(readStored() ?? 'classic')

export function useColorScheme () {
  const $q = useQuasar()

  watch(scheme, id => {
    if (typeof document !== 'undefined') document.documentElement.dataset.scheme = id
    try { localStorage.setItem(STORAGE_KEY, id) }
    catch {}
  }, { immediate: true })

  return {
    scheme,
    schemes: SCHEMES,
    setScheme: id => { scheme.value = id },
    // Quasar setzt body.body--dark; die Schemata reagieren darauf
    dark: () => $q.dark.isActive,
    toggleDark: () => $q.dark.toggle(),
    followSystem: () => $q.dark.set('auto')
  }
}
