<template>
  <!-- Edit a role, or create one (role = null). Emits "save" with the
       entered values; cancelling emits nothing.

       <RoleEditDialog v-model="open" :role="editing" :roles="roles"
                       :products="['Cockpit', 'POS']" @save="save" />

       function save(value: RoleDraft) {
         if (editing.value) Object.assign(editing.value, value)
         else roles.value.push({ id: nextId(), ...value })
       } -->
  <AppDialog
    v-model="model"
    :title="role ? 'Rolle bearbeiten' : 'Neue Rolle'"
    :actions="[
      { label: 'Abbrechen', variant: 'outline' },
      {
        label: role ? 'Speichern' : 'Anlegen',
        value: draft,
        variant: 'filled',
        disable: !valid
      }
    ]"
    class="role-edit-dialog"
    @ok="(value: RoleDraft) => emit('save', value)"
  >
    <div class="role-edit-dialog__fields">
      <q-input
        v-model="name"
        outlined
        label="Name *"
        autofocus
        :rules="[nameRule]"
        hide-bottom-space
        data-role-name
      />
      <q-input
        v-model="description"
        outlined
        label="Beschreibung"
        type="textarea"
        autogrow
        data-role-description
      />
      <div class="role-edit-dialog__pair">
        <q-select
          v-model="product"
          outlined
          label="Produkt"
          :options="products"
          data-role-product
        />
        <q-input
          v-model="code"
          outlined
          label="Code (optional)"
          :rules="[codeRule]"
          hide-bottom-space
          data-role-code
        />
      </div>
      <q-toggle
        v-model="isDefault"
        label="Standardrolle (neuen Benutzern automatisch zugewiesen)"
        data-role-default
      />
    </div>
  </AppDialog>
</template>

<script setup lang="ts">
import { computed, ref, watch } from 'vue'

import AppDialog from '@/components/AppDialog.vue'
import type { Role } from '@/data/demo'

// the editable fields of a role (everything but the id)
export type RoleDraft = Omit<Role, 'id'>

const props = defineProps<{
  // role to edit; null creates a new one
  role: Role | null
  // all roles, to keep names unique
  roles: readonly Role[]
  products: readonly string[]
}>()

const model = defineModel<boolean>({ default: false })
const emit = defineEmits<{ save: [value: RoleDraft] }>()

const name = ref('')
const description = ref('')
const code = ref('')
const product = ref('')
const isDefault = ref(false)

// every opening starts from the role (or empty for a new one)
watch(model, open => {
  if (!open) return
  name.value = props.role?.name ?? ''
  description.value = props.role?.description ?? ''
  code.value = props.role?.code ?? ''
  product.value = props.role?.product ?? props.products[0] ?? ''
  isDefault.value = props.role?.isDefault ?? false
})

function nameError(value: string): string | true {
  const trimmed = value.trim()
  if (!trimmed) return 'Name ist erforderlich'
  const taken = props.roles.some(
    r =>
      r.id !== props.role?.id && r.name.toLowerCase() === trimmed.toLowerCase()
  )
  return taken ? 'Eine Rolle mit diesem Namen gibt es schon' : true
}

const nameRule = (value: string | null) => nameError(value ?? '')
const codeRule = (value: string | null) =>
  !value || /^-?\d+$/.test(value.trim()) || 'Nur eine ganze Zahl'

const valid = computed(
  () => nameError(name.value) === true && codeRule(code.value) === true
)

// value of the main action, sent with @ok
const draft = computed<RoleDraft>(() => ({
  name: name.value.trim(),
  description: description.value.trim(),
  code: code.value.trim(),
  product: product.value,
  isDefault: isDefault.value
}))
</script>

<style lang="scss">
// fields 16px apart; an error message pushes the following fields down
// instead of every field reserving room for one
.role-edit-dialog__fields {
  display: grid;
  gap: 16px;
}
.role-edit-dialog__pair {
  display: grid;
  grid-template-columns: repeat(auto-fit, minmax(180px, 1fr));
  gap: 16px;
  align-items: start;
}
</style>
