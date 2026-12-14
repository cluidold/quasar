<template>
  <!-- Editor of a role: the title is in the app bar (route meta), the card
       spans the full width and is only as high as its content -->
  <q-page class="q-pa-md" :style-fn="minHeightPage">
    <q-card v-if="isNew || role" flat bordered class="role-detail">
      <div class="role-detail__form">
        <q-input
          v-model="form.name"
          outlined
          label="Name *"
          :autofocus="isNew"
          :rules="[nameRule]"
          hide-bottom-space
          data-role-name
        />
        <q-select
          v-model="form.product"
          outlined
          label="Produkt"
          :options="ROLE_PRODUCTS"
          data-role-product
        />
        <q-input
          v-model="form.description"
          outlined
          label="Beschreibung"
          class="role-detail__wide"
          data-role-description
        />
        <q-input
          v-model="form.code"
          outlined
          label="Code (optional)"
          :rules="[codeRule]"
          hide-bottom-space
          data-role-code
        />
        <q-checkbox
          v-model="form.isDefault"
          label="Standardrolle (neuen Benutzern automatisch zugewiesen)"
          class="role-detail__wide"
          data-role-default
        />
      </div>

      <!-- actions at the end, below a divider -->
      <div class="role-detail__actions">
        <q-btn
          outline
          color="primary"
          label="Abbrechen"
          :to="LIST"
          data-role-cancel
        />
        <q-btn
          unelevated
          color="primary"
          label="OK"
          :disable="!valid"
          data-role-save
          @click="save"
        />
      </div>
    </q-card>

    <q-card v-else flat bordered class="role-detail">
      <div class="role-detail__form">
        <div class="text-title-medium role-detail__wide"
          >Rolle nicht gefunden</div
        >
      </div>
      <div class="role-detail__actions">
        <q-btn
          unelevated
          color="primary"
          icon="arrow_back"
          label="Zur Rollenliste"
          :to="LIST"
        />
      </div>
    </q-card>
  </q-page>
</template>

<script setup lang="ts">
import { computed, reactive, ref, watch } from 'vue'
import { useRoute, useRouter } from 'vue-router'

import { minHeightPage } from '@/composables/useScale'
import { useUnsavedChanges } from '@/composables/useUnsavedChanges'
import { ROLE_PRODUCTS, emptyRole, useRoles } from '@/composables/useRoles'
import type { RoleDraft } from '@/composables/useRoles'

const LIST = '/system/rollen'

const route = useRoute()
const router = useRouter()
const { findRole, nameTaken, saveRole } = useRoles()

// /system/rollen/neu creates a role, /system/rollen/<id> edits one
const isNew = computed(() => route.params.id === undefined)
const role = computed(() =>
  isNew.value ? undefined : findRole(Number(route.params.id))
)

// form = what is edited, saved = what it is compared with for "dirty"
const form = reactive<RoleDraft>(emptyRole())
const saved = ref<RoleDraft>(emptyRole())

const pick = (r: RoleDraft): RoleDraft => ({
  name: r.name,
  description: r.description,
  code: r.code,
  product: r.product,
  isDefault: r.isDefault
})

// load the form whenever another role is shown
watch(
  () => role.value?.id,
  () => {
    saved.value = role.value ? pick(role.value) : emptyRole()
    Object.assign(form, saved.value)
  },
  { immediate: true }
)

const dirty = computed(
  () => JSON.stringify(pick(form)) !== JSON.stringify(saved.value)
)

const nameRule = (value: string | null) => {
  if (!value?.trim()) return 'Name ist erforderlich'
  return nameTaken(value, role.value?.id)
    ? 'Eine Rolle mit diesem Namen gibt es schon'
    : true
}
const codeRule = (value: string | null) =>
  !value || /^-?\d+$/.test(value.trim()) || 'Nur eine ganze Zahl'

const valid = computed(
  () => nameRule(form.name) === true && codeRule(form.code) === true
)

// "Abbrechen", the menu or the back button ask before discarding changes
useUnsavedChanges(dirty)

// OK: save (if anything changed) and back to the list
function save() {
  if (dirty.value) {
    const result = saveRole(role.value?.id ?? null, {
      ...pick(form),
      name: form.name.trim(),
      description: form.description.trim(),
      code: form.code.trim()
    })
    saved.value = pick(result)
    Object.assign(form, saved.value)
  }
  void router.push(LIST)
}
</script>

<style lang="scss">
.role-detail {
  width: 100%;
}
// two columns, wide fields span both; one column on narrow screens.
// Fields 16px apart; an error message pushes the following fields down
// instead of every field reserving room for one
.role-detail__form {
  display: grid;
  grid-template-columns: repeat(2, minmax(0, 1fr));
  gap: 16px;
  align-items: start;
  padding: 24px;
}
.role-detail__wide {
  grid-column: 1 / -1;
}
@media (max-width: 599.98px) {
  .role-detail__form {
    grid-template-columns: minmax(0, 1fr);
  }
}
.role-detail__actions {
  display: flex;
  justify-content: flex-end;
  gap: 8px;
  padding: 12px 16px;
  border-top: 1px solid
    var(
      --md-sys-color-outline-variant,
      var(--app-separator, rgba(0, 0, 0, 0.12))
    );
}
</style>
