// A ref that is restored from and written to localStorage, e.g. for
// splitter positions. Falls back to the default when storage is blocked
// or holds something that is not a finite number.

import { ref, watch } from 'vue'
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
