<template>
  <!-- Editor of a role, like the client details: header (back, title,
       delete, prev / next), the form scrolls, footer with the actions at
       the bottom of the page -->
  <FullHeightPage>
    <q-card
      v-if="isNew || role"
      flat
      bordered
      class="role-detail col column no-wrap"
    >
      <!-- fixed header -->
      <div class="role-detail__header row items-center no-wrap">
        <q-btn
          flat
          round
          icon="arrow_back"
          aria-label="Zurück zur Liste"
          :to="LIST"
        />
        <div class="col q-ml-sm" style="min-width: 0">
          <div class="text-title-large ellipsis" data-role-title>
            {{ role ? role.name : 'Neue Rolle' }}
          </div>
          <div class="text-body-medium text-on-surface-variant ellipsis">
            {{
              role
                ? `${role.product} · ID ${role.id}`
                : 'noch nicht gespeichert'
            }}
          </div>
        </div>
        <template v-if="role">
          <q-btn
            flat
            round
            icon="delete"
            aria-label="Rolle löschen"
            data-role-detail-delete
            @click="remove"
          />
          <span class="text-body-small text-on-surface-variant q-mx-sm gt-xs">
            {{ index + 1 }} / {{ sortedRoles.length }}
          </span>
          <q-btn
            flat
            round
            icon="chevron_left"
            aria-label="Vorherige Rolle"
            :disable="index === 0"
            :to="neighbour(-1)"
          />
          <q-btn
            flat
            round
            icon="chevron_right"
            aria-label="Nächste Rolle"
            :disable="index === sortedRoles.length - 1"
            :to="neighbour(1)"
          />
        </template>
      </div>

      <!-- the form scrolls, header and footer stay -->
      <div class="role-detail__body col scroll">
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
      </div>

      <!-- fixed footer at the bottom: actions -->
      <div class="role-detail__footer row items-center no-wrap">
        <span v-if="dirty" class="text-body-small text-on-surface-variant"
          >Ungespeicherte Änderungen</span
        >
        <q-space />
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

    <DetailPane v-else title="Rolle nicht gefunden">
      <div class="q-pa-md">
        <q-btn
          color="primary"
          icon="arrow_back"
          label="Zur Rollenliste"
          :to="LIST"
        />
      </div>
    </DetailPane>
  </FullHeightPage>
</template>

<script setup lang="ts">
import { computed, reactive, ref, watch } from 'vue'
import { useRoute, useRouter } from 'vue-router'

import DetailPane from '@/components/DetailPane.vue'
import FullHeightPage from '@/components/FullHeightPage.vue'
import { useUnsavedChanges } from '@/composables/useUnsavedChanges'
import { ROLE_PRODUCTS, emptyRole, useRoles } from '@/composables/useRoles'
import type { RoleDraft } from '@/composables/useRoles'

const LIST = '/system/rollen'

const route = useRoute()
const router = useRouter()
const { sortedRoles, findRole, nameTaken, saveRole, removeRoles } = useRoles()

// /system/rollen/neu creates a role, /system/rollen/<id> edits one
const isNew = computed(() => route.params.id === undefined)
const role = computed(() =>
  isNew.value ? undefined : findRole(Number(route.params.id))
)

const index = computed(() =>
  sortedRoles.value.findIndex(r => r.id === role.value?.id)
)
const neighbour = (step: number) => {
  const next = sortedRoles.value[index.value + step]
  return next ? `${LIST}/${next.id}` : ''
}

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

// load the form whenever another role is shown (prev / next, new)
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

async function remove() {
  if (!role.value) return
  if (await removeRoles([role.value])) {
    // nothing left to save: leave without the unsaved-changes question
    Object.assign(form, saved.value)
    void router.push(LIST)
  }
}
</script>

<style lang="scss">
.role-detail {
  min-height: 0;
}
.role-detail__header {
  padding: 8px;
  gap: 4px;
}
.role-detail__body {
  min-height: 0;
}
// two columns, wide fields span both; one column on narrow screens.
// Fields 16px apart; an error message pushes the following fields down
// instead of every field reserving room for one
.role-detail__form {
  display: grid;
  grid-template-columns: repeat(2, minmax(0, 1fr));
  gap: 16px;
  align-items: start;
  padding: 16px;
}
.role-detail__wide {
  grid-column: 1 / -1;
}
@media (max-width: 599.98px) {
  .role-detail__form {
    grid-template-columns: minmax(0, 1fr);
  }
}
.role-detail__footer {
  gap: 8px;
  padding: 8px 16px;
  border-top: 1px solid
    var(
      --md-sys-color-outline-variant,
      var(--app-separator, rgba(0, 0, 0, 0.12))
    );
}
</style>
