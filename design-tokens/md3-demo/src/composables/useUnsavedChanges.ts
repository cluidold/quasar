// Asks before unsaved changes are lost:
// - leaving the page in the app (links, back button, menu) and switching to
//   another record on the same page (route params, e.g. prev / next):
//   app dialog (AppDialog) "Möchten Sie die ungespeicherten Änderungen wirklich
//   verwerfen?"
// - closing or reloading the browser tab: the browser's own prompt (its
//   text cannot be changed).
//
//   const dirty = computed(() => …)
//   useUnsavedChanges(dirty)

import { onBeforeUnmount, watch } from 'vue'
import type { Ref } from 'vue'
import { onBeforeRouteLeave, onBeforeRouteUpdate } from 'vue-router'

import { useAppDialog } from '@/composables/useAppDialog'

export function useUnsavedChanges(dirty: Readonly<Ref<boolean>>) {
  const { confirm } = useAppDialog()

  // resolves true when the user discards the changes
  const confirmDiscard = () =>
    confirm({
      title: 'Ungespeicherte Änderungen',
      message: 'Möchten Sie die ungespeicherten Änderungen wirklich verwerfen?',
      // the safe choice is focused; Esc / click outside = keep editing
      cancelLabel: 'Weiter bearbeiten',
      confirmLabel: 'Verwerfen',
      destructive: true
    })

  const guard = () => (dirty.value ? confirmDiscard() : true)
  onBeforeRouteLeave(guard)
  onBeforeRouteUpdate(guard)

  function onBeforeUnload(evt: BeforeUnloadEvent) {
    evt.preventDefault()
  }
  watch(
    dirty,
    value => {
      if (value) window.addEventListener('beforeunload', onBeforeUnload)
      else window.removeEventListener('beforeunload', onBeforeUnload)
    },
    { immediate: true }
  )
  onBeforeUnmount(() =>
    window.removeEventListener('beforeunload', onBeforeUnload)
  )

  return { confirmDiscard }
}
