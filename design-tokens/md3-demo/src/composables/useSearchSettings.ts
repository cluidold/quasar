// Search settings for the client lists (Kassen, Kassen-Monitor), stored in
// localStorage. `matchClient()` and `useClientSearch()` apply them, so the
// settings page preview and the real lists search the same way.

import { computed, ref, watch } from 'vue'
import type { Ref } from 'vue'

import type { Client } from '@/data/demo'
import { storedSettings } from '@/composables/useStoredRef'

export type SearchMode = 'contains' | 'startsWith' | 'exact'
export type SearchField = 'id' | 'store' | 'name' | 'ip' | 'version'

export const SEARCH_MODES: {
  value: SearchMode
  label: string
  hint: string
}[] = [
  { value: 'contains', label: 'Enthält', hint: '„wien“ findet „Wien Mitte“' },
  {
    value: 'startsWith',
    label: 'Beginnt mit',
    hint: 'ein Wort des Feldes beginnt mit dem Suchtext'
  },
  {
    value: 'exact',
    label: 'Genau',
    hint: 'das ganze Feld entspricht dem Suchtext'
  }
]

export const SEARCH_FIELDS: { value: SearchField; label: string }[] = [
  { value: 'id', label: 'Kassen-ID' },
  { value: 'store', label: 'Filiale' },
  { value: 'name', label: 'Kasse' },
  { value: 'ip', label: 'IP-Adresse' },
  { value: 'version', label: 'Software' }
]

export const DEBOUNCE_OPTIONS = [0, 300, 600, 1000]
export const ROWS_PER_PAGE_OPTIONS = [10, 25, 50, 0] // 0 = all

export interface SearchSettings {
  mode: SearchMode
  caseSensitive: boolean
  ignoreAccents: boolean
  minChars: number
  fields: SearchField[]
  debounce: number
  rowsPerPage: number
}

const DEFAULTS: SearchSettings = {
  mode: 'contains',
  caseSensitive: false,
  ignoreAccents: true,
  minChars: 1,
  fields: ['id', 'store', 'name', 'ip'],
  debounce: 300,
  rowsPerPage: 25
}

const { state, reset } = storedSettings<SearchSettings>(
  'settings:search',
  DEFAULTS,
  {
    mode: v => SEARCH_MODES.some(m => m.value === v),
    caseSensitive: v => typeof v === 'boolean',
    ignoreAccents: v => typeof v === 'boolean',
    minChars: v => typeof v === 'number' && v >= 1 && v <= 4,
    fields: v =>
      Array.isArray(v) &&
      v.length > 0 &&
      v.every(f => SEARCH_FIELDS.some(s => s.value === f)),
    debounce: v => typeof v === 'number' && DEBOUNCE_OPTIONS.includes(v),
    rowsPerPage: v => typeof v === 'number' && ROWS_PER_PAGE_OPTIONS.includes(v)
  }
)

function normalize(text: string, s: SearchSettings) {
  let out = s.caseSensitive ? text : text.toLocaleLowerCase('de')
  // "Mönckebergstraße" is found with "monckeberg", "Čopova" with "copova"
  if (s.ignoreAccents) out = out.normalize('NFD').replace(/\p{M}/gu, '')
  return out
}

function matchValue(value: string, query: string, s: SearchSettings) {
  const v = normalize(value, s)
  if (s.mode === 'exact') return v === query
  if (s.mode === 'startsWith') {
    return (
      v.startsWith(query) ||
      v.split(/[\s.\-·/]+/).some(w => w.startsWith(query))
    )
  }
  return v.includes(query)
}

// true when the query is too short to search yet (the list stays unfiltered)
export const belowMinChars = (query: string, s: SearchSettings = state) => {
  const q = query.trim()
  return q.length > 0 && q.length < s.minChars
}

export function matchClient(
  client: Client,
  query: string,
  s: SearchSettings = state
): boolean {
  const q = query.trim()
  if (q.length < s.minChars) return true
  const nq = normalize(q, s)
  return s.fields.some(f => matchValue(client[f], nq, s))
}

// search text of a list: `input` follows the field at once, `query`
// follows after the debounce delay of the settings
export function useClientSearch(): {
  input: Ref<string | null>
  query: Ref<string>
  tooShort: Ref<boolean>
} {
  const input = ref<string | null>('')
  const query = ref('')
  let timer: ReturnType<typeof setTimeout> | undefined
  watch(input, value => {
    clearTimeout(timer)
    const text = value ?? ''
    // clearing the field applies at once
    if (state.debounce === 0 || text === '') query.value = text
    else timer = setTimeout(() => (query.value = text), state.debounce)
  })
  const tooShort = computed(() => belowMinChars(input.value ?? ''))
  return { input, query, tooShort }
}

export function useSearchSettings() {
  return { settings: state, reset, defaults: DEFAULTS }
}
