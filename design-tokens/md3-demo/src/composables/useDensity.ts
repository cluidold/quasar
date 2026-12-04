// App-wide "dense" for every Quasar component that has the prop.
//
// installDensity() (boot file) turns each component's `dense: Boolean` prop
// into `dense: { type: Boolean, default: () => <setting> }`, so every usage
// WITHOUT an explicit `dense` follows the setting; `dense` / `:dense="false"`
// written in a template still wins. Vue caches a prop default per component
// instance, so a change takes effect on remount: App.vue keys its
// <router-view> with `densityVersion`.

import { computed, reactive, ref } from 'vue'
import {
  QBanner,
  QBar,
  QBtn,
  QBtnDropdown,
  QBtnToggle,
  QCheckbox,
  QChip,
  QEditor,
  QExpansionItem,
  QField,
  QFile,
  QInput,
  QItem,
  QList,
  QMarkupTable,
  QOptionGroup,
  QRadio,
  QRange,
  QSelect,
  QSlider,
  QTable,
  QTabs,
  QToggle,
  QTree
} from 'quasar'

export interface DensityGroup {
  id: string
  label: string
  icon: string
  // the components the group switches, by name (shown in the settings)
  names: string[]
  components: unknown[]
}

export const DENSITY_GROUPS: DensityGroup[] = [
  {
    id: 'buttons',
    label: 'Buttons',
    icon: 'smart_button',
    names: ['QBtn', 'QBtnDropdown', 'QBtnToggle'],
    components: [QBtn, QBtnDropdown, QBtnToggle]
  },
  {
    id: 'fields',
    label: 'Eingabefelder',
    icon: 'edit_note',
    names: ['QInput', 'QSelect', 'QFile', 'QField'],
    components: [QInput, QSelect, QFile, QField]
  },
  {
    id: 'selection',
    label: 'Auswahl',
    icon: 'check_box',
    names: ['QCheckbox', 'QToggle', 'QRadio', 'QOptionGroup'],
    components: [QCheckbox, QToggle, QRadio, QOptionGroup]
  },
  {
    id: 'sliders',
    label: 'Slider',
    icon: 'linear_scale',
    names: ['QSlider', 'QRange'],
    components: [QSlider, QRange]
  },
  {
    id: 'lists',
    label: 'Listen',
    icon: 'list',
    names: ['QList', 'QItem', 'QExpansionItem'],
    components: [QList, QItem, QExpansionItem]
  },
  {
    id: 'tables',
    label: 'Tabellen',
    icon: 'table_chart',
    names: ['QTable', 'QMarkupTable'],
    components: [QTable, QMarkupTable]
  },
  {
    id: 'chips',
    label: 'Chips',
    icon: 'label',
    names: ['QChip'],
    components: [QChip]
  },
  {
    id: 'tabs',
    label: 'Tabs',
    icon: 'tab',
    names: ['QTabs'],
    components: [QTabs]
  },
  {
    id: 'tree',
    label: 'Baum',
    icon: 'account_tree',
    names: ['QTree'],
    components: [QTree]
  },
  {
    id: 'bars',
    label: 'Banner & Bar',
    icon: 'view_day',
    names: ['QBanner', 'QBar'],
    components: [QBanner, QBar]
  },
  {
    id: 'editor',
    label: 'Editor',
    icon: 'format_bold',
    names: ['QEditor'],
    components: [QEditor]
  }
]

const KEY = 'md3-demo:dense'

function load(): Record<string, boolean> {
  try {
    const parsed: unknown = JSON.parse(localStorage.getItem(KEY) ?? '{}')
    if (parsed !== null && typeof parsed === 'object') {
      return Object.fromEntries(
        Object.entries(parsed).filter(
          (e): e is [string, boolean] => typeof e[1] === 'boolean'
        )
      )
    }
  } catch {
    // blocked storage or invalid JSON: defaults
  }
  return {}
}

const stored = load()
const state = reactive<Record<string, boolean>>(
  Object.fromEntries(DENSITY_GROUPS.map(g => [g.id, stored[g.id] === true]))
)
// bumped on every change; App.vue remounts the pages with it
export const densityVersion = ref(0)

function persist() {
  densityVersion.value++
  try {
    localStorage.setItem(KEY, JSON.stringify(state))
  } catch {
    // not persisted, still applied
  }
}

interface PropsHolder {
  props?: Record<string, unknown>
}

let installed = false
export function installDensity(): void {
  if (installed) return
  installed = true
  for (const group of DENSITY_GROUPS) {
    for (const component of group.components as PropsHolder[]) {
      if (component.props?.dense !== undefined) {
        component.props.dense = {
          type: Boolean,
          default: () => state[group.id] === true
        }
      }
    }
  }
}

export function useDensity() {
  // true: all dense, false: none, null: some (indeterminate)
  const all = computed<boolean | null>(() => {
    const values = DENSITY_GROUPS.map(g => state[g.id] === true)
    return values.every(Boolean) ? true : values.some(Boolean) ? null : false
  })
  return {
    groups: DENSITY_GROUPS,
    state: state as Readonly<Record<string, boolean>>,
    all,
    set(id: string, value: boolean) {
      state[id] = value
      persist()
    },
    setAll(value: boolean) {
      for (const g of DENSITY_GROUPS) state[g.id] = value
      persist()
    }
  }
}
