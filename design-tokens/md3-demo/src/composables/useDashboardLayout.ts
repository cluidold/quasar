// Dashboard widget positions on a 12-column grid, saved in localStorage.
// A stored layout is merged with the defaults: unknown widgets are dropped,
// new widgets keep their default place.
//
// `createDashboardLayout(key, defaults)` makes such a layout for any
// dashboard (each with its own storage key); `useDashboardLayout` is the one
// of the main dashboard.

import { ref, watch } from 'vue'
import type { Ref } from 'vue'

export interface WidgetPlacement {
  i: string
  x: number
  y: number
  w: number
  h: number
  minW: number
  minH: number
}

const KEY = 'md3-demo:dashboard-layout'

// row unit: 32px + 16px gap; KPI tiles 3 rows, chart widgets 6 rows
export const DEFAULT_LAYOUT: WidgetPlacement[] = [
  { i: 'kpi-stores', x: 0, y: 0, w: 3, h: 3, minW: 2, minH: 3 },
  { i: 'kpi-online', x: 3, y: 0, w: 3, h: 3, minW: 2, minH: 3 },
  { i: 'kpi-receipts', x: 6, y: 0, w: 3, h: 3, minW: 2, minH: 3 },
  { i: 'kpi-alerts', x: 9, y: 0, w: 3, h: 3, minW: 2, minH: 3 },
  { i: 'clients', x: 0, y: 3, w: 4, h: 6, minW: 3, minH: 5 },
  { i: 'notifications', x: 4, y: 3, w: 4, h: 6, minW: 3, minH: 5 },
  { i: 'rollout', x: 8, y: 3, w: 4, h: 6, minW: 3, minH: 4 },
  { i: 'receipts', x: 0, y: 9, w: 8, h: 6, minW: 4, minH: 4 },
  { i: 'events', x: 8, y: 9, w: 4, h: 6, minW: 3, minH: 4 }
]

const copy = (layout: WidgetPlacement[]) => layout.map(p => ({ ...p }))
const int = (v: unknown, min: number, max: number) =>
  typeof v === 'number' && Number.isInteger(v) && v >= min && v <= max

function load(key: string, defaults: WidgetPlacement[]): WidgetPlacement[] {
  try {
    const stored: unknown = JSON.parse(localStorage.getItem(key) ?? 'null')
    if (Array.isArray(stored)) {
      return defaults.map(def => {
        const s: unknown = stored.find(
          (x: unknown) =>
            typeof x === 'object' && x !== null && 'i' in x && x.i === def.i
        )
        if (typeof s !== 'object' || s === null) return { ...def }
        const { x, y, w, h } = s as Record<string, unknown>
        return int(x, 0, 11) &&
          int(y, 0, 500) &&
          int(w, def.minW, 12) &&
          int(h, def.minH, 40)
          ? {
              ...def,
              x: x as number,
              y: y as number,
              w: w as number,
              h: h as number
            }
          : { ...def }
      })
    }
  } catch {
    // blocked storage or invalid JSON: defaults
  }
  return copy(defaults)
}

export interface DashboardLayout {
  layout: Ref<WidgetPlacement[]>
  reset: () => void
}

// One layout per dashboard: created once (module level), so it survives
// page changes; returns the composable that hands it out.
export function createDashboardLayout(
  key: string,
  defaults: WidgetPlacement[]
): () => DashboardLayout {
  const layout = ref<WidgetPlacement[]>(load(key, defaults))

  watch(
    layout,
    value => {
      try {
        localStorage.setItem(
          key,
          JSON.stringify(value.map(({ i, x, y, w, h }) => ({ i, x, y, w, h })))
        )
      } catch {
        // not persisted, still applied
      }
    },
    { deep: true }
  )

  const reset = () => {
    layout.value = copy(defaults)
  }
  return () => ({ layout, reset })
}

export const useDashboardLayout = createDashboardLayout(KEY, DEFAULT_LAYOUT)
