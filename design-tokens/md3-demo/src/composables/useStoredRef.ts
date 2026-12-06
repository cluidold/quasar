// A ref that is restored from and written to localStorage, e.g. for
// splitter positions. Falls back to the default when storage is blocked
// or holds something that is not a finite number.

import { reactive, ref, watch } from 'vue'
import type { Ref } from 'vue'

const PREFIX = 'md3-demo:'

export function useStoredNumber(key: string, fallback: number): Ref<number> {
  let initial = fallback
  try {
    const stored = Number(localStorage.getItem(PREFIX + key) ?? Number.NaN)
    if (Number.isFinite(stored)) initial = stored
  } catch {
    // private mode, blocked storage
  }
  const value = ref(initial)
  watch(value, v => {
    try {
      localStorage.setItem(PREFIX + key, String(Math.round(v * 10) / 10))
    } catch {
      // not persisted, still applied
    }
  })
  return value
}

// A settings object restored from and written to localStorage as JSON.
// Each stored field is kept only if `valid` accepts it, so old or edited
// storage can never break the app; missing fields take the default.
export function storedSettings<T extends object>(
  key: string,
  defaults: T,
  valid: { [K in keyof T]: (value: unknown) => boolean }
): { state: T; reset: () => void } {
  // a copy: arrays in the defaults must not be mutated through the state
  const state = reactive(structuredClone(defaults)) as T
  try {
    const stored: unknown = JSON.parse(
      localStorage.getItem(PREFIX + key) ?? '{}'
    )
    if (typeof stored === 'object' && stored !== null) {
      for (const k of Object.keys(defaults) as (keyof T)[]) {
        const value: unknown = (stored as Record<keyof T, unknown>)[k]
        if (value !== undefined && valid[k](value)) {
          state[k] = value as T[keyof T]
        }
      }
    }
  } catch {
    // blocked storage or invalid JSON: defaults
  }
  watch(
    state,
    value => {
      try {
        localStorage.setItem(PREFIX + key, JSON.stringify(value))
      } catch {
        // not persisted, still applied
      }
    },
    { deep: true }
  )
  return {
    state,
    reset: () => {
      Object.assign(state, structuredClone(defaults))
    }
  }
}
