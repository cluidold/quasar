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
//   Starts with DEFAULT_SCHEME until the user picks one. 'baseline' (M3's
//   default) exists in MD3 only; MD2 shows Quasar Classic instead.
// darkMode: 'auto' (follow the OS), 'light' or 'dark' – Quasar's Dark plugin.

import { computed, ref } from 'vue'
import type { ComputedRef, Ref } from 'vue'
import { Dark } from 'quasar'

import md3Css from '@/css/design-md3.css?inline'
import md2Css from '@/css/design-md2.css?inline'
import md3Schemes from '../../../theming/md3/quasarmdv3-schemes.json'
import md2Schemes from '../../../theming/dist/schemes.json'

export type Design = 'md2' | 'md3'
export type DarkMode = 'auto' | 'light' | 'dark'

export interface DesignOption {
  value: Design
  label: string
}

export interface SchemeOption {
  id: string
  name: string
  description: string
  // four colors for the picker: primary, secondary, tertiary/accent, a surface
  swatches: [string, string, string, string]
}

export const designs: readonly DesignOption[] = [
  { value: 'md2', label: 'Material 2' },
  { value: 'md3', label: 'Material 3' }
]

const SCHEMES: Record<Design, SchemeOption[]> = {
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
// the colors built into each design's CSS: shown WITHOUT <html data-scheme>.
// Not the start scheme — that is DEFAULT_SCHEME.
const BASE_SCHEME: Record<Design, string> = {
  md3: 'baseline',
  md2: 'classic'
}
// scheme on first visit (nothing stored yet); must exist in both designs
// or it falls back to BASE_SCHEME there. A scheme the user picked is
// stored and wins over this.
export const DEFAULT_SCHEME = 'gold'

const KEYS = {
  design: 'md3-demo:design',
  scheme: 'md3-demo:scheme',
  dark: 'md3-demo:dark'
}
const DARK_MODES: readonly DarkMode[] = ['auto', 'light', 'dark']

const isDesign = (value: string | null): value is Design =>
  designs.some(d => d.value === value)
const isDarkMode = (value: string | null): value is DarkMode =>
  DARK_MODES.some(m => m === value)

function read(key: string): string | null {
  try {
    return localStorage.getItem(key)
  } catch {
    return null // private mode, blocked storage
  }
}
function write(key: string, value: string): void {
  try {
    localStorage.setItem(key, value)
  } catch {
    // not persisted, still applied
  }
}

const storedDesign = read(KEYS.design)
const design = ref<Design>(isDesign(storedDesign) ? storedDesign : 'md3')

const knownSchemes = new Set([...SCHEMES.md3, ...SCHEMES.md2].map(s => s.id))
const storedScheme = read(KEYS.scheme)
const scheme = ref(
  storedScheme !== null && knownSchemes.has(storedScheme)
    ? storedScheme
    : DEFAULT_SCHEME
)

const storedDark = read(KEYS.dark)
const darkMode = ref<DarkMode>(isDarkMode(storedDark) ? storedDark : 'auto')

const schemes = computed(() => SCHEMES[design.value])
// the scheme actually shown: one the current design does not have falls
// back to that design's base colors (baseline → Quasar Classic in MD2)
const activeScheme = computed(() =>
  schemes.value.some(s => s.id === scheme.value)
    ? scheme.value
    : BASE_SCHEME[design.value]
)

const DESIGN_CSS: Record<Design, string> = { md3: md3Css, md2: md2Css }
const styles: Partial<Record<Design, HTMLStyleElement>> = {}

function applyDesign(value: Design): void {
  for (const name of Object.keys(DESIGN_CSS) as Design[]) {
    let el = styles[name]
    if (el === undefined) {
      el = document.createElement('style')
      el.dataset.design = name
      el.textContent = DESIGN_CSS[name]
      document.head.appendChild(el)
      styles[name] = el
    }
    // media instead of `disabled`: kept off reliably, re-enabled instantly
    el.media = name === value ? 'all' : 'not all'
  }
  document.documentElement.dataset.design = value
}
function applyScheme(): void {
  const id = activeScheme.value
  if (id === BASE_SCHEME[design.value]) {
    delete document.documentElement.dataset.scheme
  } else {
    document.documentElement.dataset.scheme = id
  }
}
function applyDark(mode: DarkMode): void {
  Dark.set(mode === 'auto' ? 'auto' : mode === 'dark')
}

// called once from the theme boot file, before the app mounts
export function initTheme(): void {
  applyDesign(design.value)
  applyScheme()
  applyDark(darkMode.value)
}

export interface Theme {
  designs: readonly DesignOption[]
  design: Readonly<Ref<Design>>
  schemes: ComputedRef<SchemeOption[]>
  scheme: Readonly<Ref<string>>
  activeScheme: ComputedRef<string>
  darkMode: Readonly<Ref<DarkMode>>
  setDesign: (value: Design) => void
  setScheme: (id: string) => void
  setDarkMode: (mode: DarkMode) => void
}

export function useTheme(): Theme {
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
