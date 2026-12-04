// Page scaling (zoom of the whole UI) and text size (like Android's font
// size setting), both stored in localStorage.
//
// - Page scale: CSS `zoom` on <html>, so px and rem sizes, icons and
//   spacing all grow together; menus and tooltips stay in place.
//   Quasar measures the window in unzoomed px (`$q.screen.height` is
//   innerHeight), while the zoomed page only has innerHeight / zoom CSS px:
//   full-height pages therefore use `viewportHeight` instead of QPage's
//   `height` argument, and app.scss caps QLayout's min-height accordingly.
// - Text size: the root font size. The MD3 type scale (and Quasar's
//   typography classes) are in rem, so text grows while fixed px sizes
//   (field heights, icons, paddings) stay.

import { computed, ref, watch } from 'vue'
import { Screen } from 'quasar'

export const PAGE_SCALE = { min: 0.8, max: 1.5, step: 0.05, default: 1 }

export type TextSize = 'small' | 'medium' | 'large'

export const TEXT_SIZES: { value: TextSize; label: string; factor: number }[] =
  [
    { value: 'small', label: 'Klein', factor: 0.875 },
    { value: 'medium', label: 'Mittel', factor: 1 },
    { value: 'large', label: 'Groß', factor: 1.15 }
  ]

const PAGE_KEY = 'md3-demo:page-scale'
const TEXT_KEY = 'md3-demo:text-size'

const isTextSize = (v: unknown): v is TextSize =>
  TEXT_SIZES.some(t => t.value === v)

function read(key: string): string | null {
  try {
    return localStorage.getItem(key)
  } catch {
    return null // private mode, blocked storage
  }
}
function write(key: string, value: string) {
  try {
    localStorage.setItem(key, value)
  } catch {
    // not persisted, still applied
  }
}

function clampScale(v: number) {
  if (!Number.isFinite(v)) return PAGE_SCALE.default
  const stepped = Math.round(v / PAGE_SCALE.step) * PAGE_SCALE.step
  return (
    Math.round(
      Math.min(PAGE_SCALE.max, Math.max(PAGE_SCALE.min, stepped)) * 100
    ) / 100
  )
}

const pageScale = ref(clampScale(Number(read(PAGE_KEY) ?? PAGE_SCALE.default)))
const storedText = read(TEXT_KEY)
const textSize = ref<TextSize>(isTextSize(storedText) ? storedText : 'medium')

// visible height in (zoomed) CSS px
export const viewportHeight = computed(() => Screen.height / pageScale.value)

// QPage style-fn for pages that fill at least the visible area
export const minHeightPage = (offset: number) => ({
  minHeight: `${viewportHeight.value - offset}px`
})

function apply() {
  const root = document.documentElement
  const factor = TEXT_SIZES.find(t => t.value === textSize.value)?.factor ?? 1
  root.style.setProperty('zoom', String(pageScale.value))
  root.style.setProperty('--app-zoom', String(pageScale.value))
  root.style.fontSize = `${factor * 100}%`
  root.dataset.textSize = textSize.value
}

let installed = false
export function installScale() {
  if (installed) return
  installed = true
  apply()
  watch([pageScale, textSize], () => {
    write(PAGE_KEY, String(pageScale.value))
    write(TEXT_KEY, textSize.value)
    apply()
  })
}

export function useScale() {
  return {
    pageScale,
    textSize,
    setPageScale: (v: number) => {
      pageScale.value = clampScale(v)
    },
    setTextSize: (v: TextSize) => {
      textSize.value = v
    },
    isDefault: computed(
      () =>
        pageScale.value === PAGE_SCALE.default && textSize.value === 'medium'
    ),
    reset: () => {
      pageScale.value = PAGE_SCALE.default
      textSize.value = 'medium'
    }
  }
}
