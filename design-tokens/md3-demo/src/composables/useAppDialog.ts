// Dialogs of the app, all with the same look (AppDialog.vue): title,
// content and actions; outline button for the safe choice, filled button
// for the main action.
//
// From code (resolves with the value of the clicked action, undefined when
// cancelled, Esc or click outside):
//
//   const { open, confirm, alert } = useAppDialog()
//   if (await confirm({ title: 'Kasse löschen?', message: '…',
//                       confirmLabel: 'Löschen', destructive: true })) { … }
//   const choice = await open<'pdf' | 'csv'>({ title: 'Export', actions: [
//     { label: 'Abbrechen', variant: 'outline' },
//     { label: 'CSV', value: 'csv', variant: 'outline' },
//     { label: 'PDF', value: 'pdf', variant: 'filled' } ] })
//
// In a template with own content: <AppDialog v-model="show" title="…"
// :actions="[…]" @ok="…"> … </AppDialog> (see AppDialog.vue)

import { useQuasar } from 'quasar'

import AppDialog from '@/components/AppDialog.vue'

export type DialogActionVariant = 'filled' | 'outline' | 'text'

export interface DialogAction {
  label: string
  // returned by open() / emitted with "ok"; leave it out for a cancel action
  value?: unknown
  // filled = main action, outline = secondary / cancel, text = least emphasis
  variant?: DialogActionVariant
  color?: string
  icon?: string
  // focused when the dialog opens (use it on the safe choice)
  autofocus?: boolean
  disable?: boolean
}

export interface AppDialogOptions {
  title?: string
  // plain text; line breaks are kept. Own markup: use the default slot
  message?: string
  // M3 hero icon above the title (centered layout)
  icon?: string
  actions?: DialogAction[]
  // no closing by Esc or click outside
  persistent?: boolean
  // width of the dialog as CSS length, e.g. '90vw' or '800px'; never wider
  // than the window. Default 560px (M3 basic dialog: 280–560px)
  width?: string
}

export interface ConfirmOptions {
  title: string
  message?: string
  icon?: string
  confirmLabel?: string
  cancelLabel?: string
  // destructive main action (delete, discard): error color
  destructive?: boolean
}

export function useAppDialog() {
  const $q = useQuasar()

  function open<T = unknown>(
    options: AppDialogOptions
  ): Promise<T | undefined> {
    return new Promise(resolve => {
      $q.dialog({ component: AppDialog, componentProps: options })
        .onOk((value: T) => resolve(value))
        .onCancel(() => resolve(undefined))
    })
  }

  async function confirm(options: ConfirmOptions): Promise<boolean> {
    const {
      confirmLabel = 'OK',
      cancelLabel = 'Abbrechen',
      destructive = false,
      ...rest
    } = options
    const result = await open<boolean>({
      ...rest,
      actions: [
        { label: cancelLabel, variant: 'outline', autofocus: true },
        {
          label: confirmLabel,
          value: true,
          variant: 'filled',
          color: destructive ? 'negative' : 'primary'
        }
      ]
    })
    return result === true
  }

  async function alert(
    options: Omit<AppDialogOptions, 'actions'> & { okLabel?: string }
  ): Promise<void> {
    const { okLabel = 'OK', ...rest } = options
    await open({
      ...rest,
      actions: [
        { label: okLabel, value: true, variant: 'filled', autofocus: true }
      ]
    })
  }

  return { open, confirm, alert }
}
