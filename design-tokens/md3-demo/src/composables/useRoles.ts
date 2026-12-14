// Roles of the demo, shared by the list (RolesPage) and the detail page
// (RoleDetailPage). A copy of the sample data in memory: changes last until
// the browser tab is reloaded.
//
//   const { roles, findRole, saveRole, removeRoles } = useRoles()
//   saveRole(null, draft)          // create, returns the new role
//   saveRole(role.id, draft)       // update
//   await removeRoles([role])      // asks (AppDialog), true when deleted

import { computed, ref } from 'vue'
import { useQuasar } from 'quasar'

import { useAppDialog } from '@/composables/useAppDialog'
import { roles as sampleRoles } from '@/data/demo'
import type { Role } from '@/data/demo'

// the editable fields of a role (everything but the id)
export type RoleDraft = Omit<Role, 'id'>

const roles = ref<Role[]>(sampleRoles.map(r => ({ ...r })))

export const ROLE_PRODUCTS = [
  ...new Set(sampleRoles.map(r => r.product))
].sort()

// list order (by name), also used for prev / next on the detail page
const sortedRoles = computed(() =>
  [...roles.value].sort((a, b) =>
    a.name.localeCompare(b.name, undefined, { sensitivity: 'base' })
  )
)

export const emptyRole = (): RoleDraft => ({
  name: '',
  description: '',
  code: '',
  product: ROLE_PRODUCTS[0] ?? '',
  isDefault: false
})

export function useRoles() {
  const $q = useQuasar()
  const { confirm } = useAppDialog()

  const findRole = (id: number) => roles.value.find(r => r.id === id)

  // a name is unique regardless of case; exceptId = the role being edited
  const nameTaken = (name: string, exceptId?: number) =>
    roles.value.some(
      r =>
        r.id !== exceptId && r.name.toLowerCase() === name.trim().toLowerCase()
    )

  function saveRole(id: number | null, draft: RoleDraft): Role {
    const existing = id === null ? undefined : findRole(id)
    if (existing) {
      Object.assign(existing, draft)
      $q.notify({ message: `Rolle „${draft.name}“ gespeichert`, icon: 'check' })
      return existing
    }
    const role = {
      id: Math.max(0, ...roles.value.map(r => r.id)) + 1,
      ...draft
    }
    roles.value.push(role)
    $q.notify({ message: `Rolle „${draft.name}“ angelegt`, icon: 'check' })
    return role
  }

  // asks with the app dialog and deletes right away when confirmed
  async function removeRoles(targets: readonly Role[]): Promise<boolean> {
    if (targets.length === 0) return false
    const single = targets.length === 1 ? targets[0] : undefined
    const names = targets.map(r => `„${r.name}“`).join(', ')
    const ok = await confirm({
      title: single ? 'Rolle löschen?' : `${targets.length} Rollen löschen?`,
      message:
        (single
          ? `Die Rolle ${names} wird gelöscht. Benutzer mit dieser Rolle verlieren die zugehörigen Rechte.`
          : `Die Rollen ${names} werden gelöscht. Benutzer mit diesen Rollen verlieren die zugehörigen Rechte.`) +
        ' Das kann nicht rückgängig gemacht werden.',
      icon: 'delete',
      confirmLabel: 'Löschen',
      destructive: true
    })
    if (!ok) return false

    const ids = new Set(targets.map(r => r.id))
    roles.value = roles.value.filter(r => !ids.has(r.id))
    $q.notify({
      message: single
        ? `Rolle „${single.name}“ gelöscht`
        : `${targets.length} Rollen gelöscht`,
      icon: 'delete'
    })
    return true
  }

  return { roles, sortedRoles, findRole, nameTaken, saveRole, removeRoles }
}
