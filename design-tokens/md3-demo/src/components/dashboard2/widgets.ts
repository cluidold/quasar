// The widgets of "Dashboard 2": id → component and default place on the
// 12-column grid. A new widget is one entry here (plus its component);
// the page and the stored layouts (one per company) pick it up
// automatically.
// Row unit: 32px + 16px gap, so h: 6 ≈ 272px.

import type { Component } from 'vue'

import ClientsWidget from './ClientsWidget.vue'
import CompaniesWidget from './CompaniesWidget.vue'
import ConfigEntriesWidget from './ConfigEntriesWidget.vue'
import DateTimeWidget from './DateTimeWidget.vue'
import EventsWidget from './EventsWidget.vue'
import RolloutsWidget from './RolloutsWidget.vue'
import type { WidgetPlacement } from '@/composables/useDashboardLayout'

export interface WidgetDefinition {
  component: Component
  // default position and size; minW / minH limit resizing
  place: Omit<WidgetPlacement, 'i'>
}

export const WIDGETS: Record<string, WidgetDefinition> = {
  datetime: {
    component: DateTimeWidget,
    place: { x: 0, y: 0, w: 3, h: 6, minW: 2, minH: 5 }
  },
  companies: {
    component: CompaniesWidget,
    place: { x: 3, y: 0, w: 3, h: 6, minW: 3, minH: 6 }
  },
  clients: {
    component: ClientsWidget,
    place: { x: 6, y: 0, w: 3, h: 6, minW: 3, minH: 5 }
  },
  events: {
    component: EventsWidget,
    place: { x: 9, y: 0, w: 3, h: 6, minW: 3, minH: 5 }
  },
  rollouts: {
    component: RolloutsWidget,
    place: { x: 0, y: 6, w: 6, h: 6, minW: 3, minH: 4 }
  },
  configEntries: {
    component: ConfigEntriesWidget,
    place: { x: 6, y: 6, w: 6, h: 6, minW: 3, minH: 4 }
  }
}

export const DEFAULT_LAYOUT: WidgetPlacement[] = Object.entries(WIDGETS).map(
  ([i, w]) => ({ i, ...w.place })
)

// one stored layout per company: each company can have its own dashboard
export const layoutKey = (companyId: number) =>
  `md3-demo:dashboard2-layout:${companyId}`
