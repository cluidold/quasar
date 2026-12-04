// Design, color scheme and dark mode for the whole app, persisted in
// localStorage.
//
//   const { design, setDesign, schemes, scheme, activeScheme, setScheme,
//           darkMode, setDarkMode } = useTheme()
//
// design: 'md3' (quasarmdv3.css) or 'md2' (Quasar's own look + theming).
//   Both are bundled as CSS strings and injected as <style> blocks after
//   Quasar's CSS; only the selected one is enabled, so switching is instant
//   and every selector keeps its original specificity.
// scheme: applied as <html data-scheme="…">, which both designs read.
//   'baseline' (M3's default) exists in MD3 only; MD2 shows Quasar Classic.
// darkMode: 'auto' (follow the OS), 'light' or 'dark' – Quasar's Dark plugin.

import { computed, ref } from 'vue'
import { Dark } from 'quasar'

import md3Css from '@/css/design-md3.css?inline'
import md2Css from '@/css/design-md2.css?inline'
import md3Schemes from '../../../theming/md3/quasarmdv3-schemes.json'
import md2Schemes from '../../../theming/dist/schemes.json'

export const designs = [
  { value: 'md2', label: 'Material 2' },
  { value: 'md3', label: 'Material 3' }
]

const SCHEMES = {
  md3: md3Schemes.map(({ id, name, description, light }) => ({
    id,
    name,
    description,
    swatches: [
      light.sys.primary,
      light.sys.secondary,
      light.sys.tertiary,
      light.sys['primary-container']
    ]
  })),
  md2: md2Schemes.map(({ id, name, description, light }) => ({
    id,
    name,
    description,
    swatches: [light.primary, light.secondary, light.accent, light.bg]
  }))
}
const DEFAULT_SCHEME = { md3: 'baseline', md2: 'classic' }

const KEYS = {
  design: 'md3-demo:design',
  scheme: 'md3-demo:scheme',
  dark: 'md3-demo:dark'
}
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

const storedDesign = read(KEYS.design)
const design = ref(
  designs.some(d => d.value === storedDesign) ? storedDesign : 'md3'
)

const knownSchemes = new Set([...SCHEMES.md3, ...SCHEMES.md2].map(s => s.id))
const storedScheme = read(KEYS.scheme)
const scheme = ref(knownSchemes.has(storedScheme) ? storedScheme : 'baseline')

const storedDark = read(KEYS.dark)
const darkMode = ref(DARK_MODES.includes(storedDark) ? storedDark : 'auto')

const schemes = computed(() => SCHEMES[design.value])
// the scheme actually shown: one the current design does not have falls
// back to that design's default (baseline → Quasar Classic in MD2)
const activeScheme = computed(() =>
  schemes.value.some(s => s.id === scheme.value)
    ? scheme.value
    : DEFAULT_SCHEME[design.value]
)

const styles = {}
function applyDesign(value) {
  for (const [name, css] of [
    ['md3', md3Css],
    ['md2', md2Css]
  ]) {
    if (styles[name] === undefined) {
      const el = document.createElement('style')
      el.dataset.design = name
      el.textContent = css
      document.head.appendChild(el)
      styles[name] = el
    }
    // media instead of `disabled`: kept off reliably, re-enabled instantly
    styles[name].media = name === value ? 'all' : 'not all'
  }
  document.documentElement.dataset.design = value
}
function applyScheme() {
  const id = activeScheme.value
  if (id === DEFAULT_SCHEME[design.value]) {
    delete document.documentElement.dataset.scheme
  } else {
    document.documentElement.dataset.scheme = id
  }
}
function applyDark(mode) {
  Dark.set(mode === 'auto' ? 'auto' : mode === 'dark')
}

// called once from the theme boot file, before the app mounts
export function initTheme() {
  applyDesign(design.value)
  applyScheme()
  applyDark(darkMode.value)
}

export function useTheme() {
  return {
    designs,
    design,
    schemes,
    scheme,
    activeScheme,
    darkMode,
    setDesign(value) {
      design.value = value
      applyDesign(value)
      applyScheme()
      write(KEYS.design, value)
    },
    setScheme(id) {
      scheme.value = id
      applyScheme()
      write(KEYS.scheme, id)
    },
    setDarkMode(mode) {
      darkMode.value = mode
      applyDark(mode)
      write(KEYS.dark, mode)
    }
  }
}
