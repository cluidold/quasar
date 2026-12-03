// Color scheme + dark mode for the whole app, persisted in localStorage.
//
//   const { schemes, scheme, setScheme, darkMode, setDarkMode } = useTheme()
//
// scheme: 'baseline' (M3 default) or one of the five theming schemes,
// applied as <html data-scheme="…"> (see quasarmdv3-schemes.css).
// darkMode: 'auto' (follow the OS), 'light' or 'dark' – Quasar's Dark plugin.

import { ref } from 'vue'
import { Dark } from 'quasar'

import schemeData from '../../../theming/md3/quasarmdv3-schemes.json'

export const schemes = schemeData.map(({ id, name, description, light }) => ({
  id,
  name,
  description,
  swatches: [
    light.sys.primary,
    light.sys.secondary,
    light.sys.tertiary,
    light.sys['primary-container']
  ]
}))

const SCHEME_KEY = 'md3-demo:scheme'
const DARK_KEY = 'md3-demo:dark'
const DARK_MODES = ['auto', 'light', 'dark']

function read(key) {
  try {
    return localStorage.getItem(key)
  } catch {
    return null // private mode, blocked storage
  }
}
function write(key, value) {
  try {
    localStorage.setItem(key, value)
  } catch {
    // not persisted, still applied
  }
}

const storedScheme = read(SCHEME_KEY)
const scheme = ref(
  schemes.some(s => s.id === storedScheme) ? storedScheme : 'baseline'
)
const storedDark = read(DARK_KEY)
const darkMode = ref(DARK_MODES.includes(storedDark) ? storedDark : 'auto')

function applyScheme(id) {
  if (id === 'baseline') delete document.documentElement.dataset.scheme
  else document.documentElement.dataset.scheme = id
}
function applyDark(mode) {
  Dark.set(mode === 'auto' ? 'auto' : mode === 'dark')
}

// called once from the theme boot file, before the app mounts
export function initTheme() {
  applyScheme(scheme.value)
  applyDark(darkMode.value)
}

export function useTheme() {
  return {
    schemes,
    scheme,
    darkMode,
    setScheme(id) {
      scheme.value = id
      applyScheme(id)
      write(SCHEME_KEY, id)
    },
    setDarkMode(mode) {
      darkMode.value = mode
      applyDark(mode)
      write(DARK_KEY, mode)
    }
  }
}
