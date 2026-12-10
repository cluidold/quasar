<template>
  <!-- The app's dialog: title, content, actions. Opened from code with
       useAppDialog() (Quasar Dialog plugin), or used in a template:

       <AppDialog v-model="show" title="Kasse umbenennen"
                  :actions="[{ label: 'Abbrechen', variant: 'outline' },
                             { label: 'Speichern', value: 'save', variant: 'filled' }]"
                  @ok="save">
         <q-input v-model="name" outlined label="Name" autofocus />
       </AppDialog>

       Slots: default (content, instead of `message`), actions (own buttons;
       gets { ok, cancel }). -->
  <q-dialog
    ref="dialogRef"
    v-bind="$attrs"
    :persistent="persistent"
    @hide="onDialogHide"
  >
    <!-- maxWidth: Quasar caps dialogs at 560px from 600px window width;
         the `width` prop decides instead -->
    <q-card
      class="app-dialog"
      :class="{ 'app-dialog--hero': icon }"
      :style="{ width: `min(100%, ${width})`, maxWidth: 'none' }"
      :aria-labelledby="title ? titleId : undefined"
    >
      <div v-if="icon || title" class="app-dialog__header">
        <q-icon v-if="icon" :name="icon" size="24px" class="app-dialog__icon" />
        <h2 v-if="title" :id="titleId" class="app-dialog__title">
          {{ title }}
        </h2>
      </div>

      <div class="app-dialog__content">
        <slot>
          <p class="app-dialog__message">{{ message }}</p>
        </slot>
      </div>

      <div class="app-dialog__actions">
        <slot name="actions" :ok="onDialogOK" :cancel="onDialogCancel">
          <q-btn
            v-for="(action, i) in actions"
            :key="i"
            :label="action.label"
            :icon="action.icon"
            :color="action.color ?? 'primary'"
            :outline="(action.variant ?? 'text') === 'outline'"
            :unelevated="action.variant === 'filled'"
            :flat="(action.variant ?? 'text') === 'text'"
            :disable="action.disable"
            :autofocus="action.autofocus"
            no-caps
            :data-dialog-action="
              action.value === undefined ? 'cancel' : String(action.value)
            "
            @click="choose(action)"
          />
        </slot>
      </div>
    </q-card>
  </q-dialog>
</template>

<script setup lang="ts">
import { useId } from 'vue'
import { useDialogPluginComponent } from 'quasar'

import type { DialogAction } from '@/composables/useAppDialog'

defineOptions({ inheritAttrs: false })

withDefaults(
  defineProps<{
    title?: string
    message?: string
    icon?: string
    actions?: DialogAction[]
    persistent?: boolean
    width?: string
  }>(),
  {
    title: '',
    message: '',
    icon: '',
    actions: () => [{ label: 'OK', value: true, variant: 'filled' }],
    persistent: false,
    width: '560px'
  }
)
defineEmits({ ...useDialogPluginComponent.emitsObject })

const { dialogRef, onDialogHide, onDialogOK, onDialogCancel } =
  useDialogPluginComponent()
const titleId = useId()

// an action without value cancels; any other closes with its value
function choose(action: DialogAction) {
  if (action.value === undefined) onDialogCancel()
  else onDialogOK(action.value)
}
</script>

<style lang="scss">
// M3 basic dialog: 24px padding, headline-small title, body-medium
// supporting text in on-surface-variant, actions at the end with 8px gap
.app-dialog {
  min-width: min(280px, 100%);
  padding: 24px;
  display: flex;
  flex-direction: column;
  gap: 16px;
  border-radius: var(--md-sys-shape-corner-extra-large, 28px) !important;
}
.app-dialog__header {
  display: flex;
  flex-direction: column;
  gap: 16px;
}
.app-dialog--hero .app-dialog__header {
  align-items: center;
  text-align: center;
}
.app-dialog__icon {
  color: var(--md-sys-color-secondary, var(--q-primary));
}
.app-dialog__title {
  margin: 0;
  font-size: var(--md-sys-typescale-headline-small-size, 1.5rem);
  line-height: var(--md-sys-typescale-headline-small-line-height, 2rem);
  font-weight: var(--md-sys-typescale-headline-small-weight, 400);
  letter-spacing: normal;
  color: var(--md-sys-color-on-surface, inherit);
}
.app-dialog__content {
  overflow: auto;
  min-height: 0;
  font-size: var(--md-sys-typescale-body-medium-size, 0.875rem);
  line-height: var(--md-sys-typescale-body-medium-line-height, 1.25rem);
  color: var(--md-sys-color-on-surface-variant, inherit);
}
.app-dialog__message {
  margin: 0;
  white-space: pre-line;
}
.app-dialog__actions {
  display: flex;
  flex-wrap: wrap;
  justify-content: flex-end;
  gap: 8px;
  padding-top: 8px;
}
</style>
