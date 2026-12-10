// Asks before unsaved changes are lost:
// - leaving the page in the app (links, back button, menu) and switching to
//   another record on the same page (route params, e.g. prev / next):
//   Quasar dialog "Möchten Sie die ungespeicherten Änderungen wirklich
//   verwerfen?"
// - closing or reloading the browser tab: the browser's own prompt (its
//   text cannot be changed).
//
//   const dirty = computed(() => …)
//   useUnsavedChanges(dirty)

import { onBeforeUnmount, watch } from 'vue'
import type { Ref } from 'vue'
import { useQuasar } from 'quasar'
import { onBeforeRouteLeave, onBeforeRouteUpdate } from 'vue-router'

export function useUnsavedChanges(dirty: Readonly<Ref<boolean>>) {
  const $q = useQuasar()

  // resolves true when the user discards the changes
  function confirmDiscard(): Promise<boolean> {
    return new Promise(resolve => {
      $q.dialog({
        title: 'Ungespeicherte Änderungen',
        message:
          'Möchten Sie die ungespeicherten Änderungen wirklich verwerfen?',
        class: 'unsaved-changes-dialog',
        // safe choice first and focused; Esc / click outside = keep editing
        cancel: { label: 'Weiter bearbeiten', flat: true, color: 'primary' },
        ok: { label: 'Verwerfen', flat: true, color: 'negative' },
        focus: 'cancel'
      })
        .onOk(() => resolve(true))
        .onCancel(() => resolve(false))
    })
  }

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
