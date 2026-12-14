<template>
  <FullHeightPage>
    <!-- 1 column: the card fills the page, only the table body scrolls -->
    <DetailPane title="Rollen" body-class="roles__body">
      <template #actions>
        <q-input
          v-model="search"
          outlined
          dense
          clearable
          placeholder="Suche"
          class="roles__search"
        >
          <template #append><q-icon name="search" /></template>
        </q-input>
      </template>
      <template #toolbar>
        <div class="row items-center q-gutter-sm">
          <q-btn
            color="primary"
            icon="add"
            label="Neue Rolle"
            data-role-new
            @click="openEditor(null)"
          />
          <q-btn class="md3-tonal" icon="file_download" label="Export" />
          <q-btn flat round icon="refresh" aria-label="Aktualisieren" />
          <q-btn
            flat
            round
            icon="delete"
            aria-label="Auswahl löschen"
            :disable="selection.length === 0"
            data-role-delete-selection
            @click="deleteRoles(selection)"
          />
          <q-space />
          <q-btn-toggle
            v-model="product"
            outline
            no-caps
            toggle-color="secondary-container"
            toggle-text-color="on-secondary-container"
            :options="productOptions"
          />
        </div>
      </template>

      <q-table
        v-model:selected="selection"
        v-model:pagination="pagination"
        :rows="rows"
        :columns="columns"
        :filter="search ?? ''"
        row-key="id"
        selection="multiple"
        flat
        class="roles__table sticky-header-table"
        :rows-per-page-options="[10, 25, 50, 0]"
        @row-dblclick="(_evt: Event, row: Role) => openEditor(row)"
      >
        <template #body-cell-isDefault="props">
          <q-td :props="props">
            <q-checkbox
              :model-value="props.value"
              disable
              dense
              :aria-label="`${props.row.name} Standard`"
            />
          </q-td>
        </template>
        <template #body-cell-actions="props">
          <q-td :props="props" auto-width>
            <q-btn
              flat
              round
              dense
              icon="edit"
              :aria-label="`${props.row.name} bearbeiten`"
              data-role-edit
              @click="openEditor(props.row)"
            />
            <q-btn
              flat
              round
              dense
              icon="delete"
              :aria-label="`${props.row.name} löschen`"
              data-role-delete
              @click="deleteRoles([props.row])"
            />
          </q-td>
        </template>
      </q-table>
    </DetailPane>

    <RoleEditDialog
      v-model="editorOpen"
      :role="editing"
      :roles="roleList"
      :products="products"
      @save="saveRole"
    />
  </FullHeightPage>
</template>

<script setup lang="ts">
import { computed, ref } from 'vue'
import { useQuasar } from 'quasar'
import type { QTableColumn } from 'quasar'

import DetailPane from '@/components/DetailPane.vue'
import FullHeightPage from '@/components/FullHeightPage.vue'
import RoleEditDialog from '@/components/RoleEditDialog.vue'
import type { RoleDraft } from '@/components/RoleEditDialog.vue'
import { useAppDialog } from '@/composables/useAppDialog'
import { roles } from '@/data/demo'
import type { Role } from '@/data/demo'

const $q = useQuasar()
const { confirm } = useAppDialog()

// editable copy of the demo data (changes live until the page is left)
const roleList = ref<Role[]>(roles.map(r => ({ ...r })))

const search = ref<string | null>('')
const selection = ref<Role[]>([])
const pagination = ref({
  rowsPerPage: 25,
  sortBy: 'name',
  descending: false,
  page: 1
})

const products = [...new Set(roles.map(r => r.product))].sort()
const productOptions = [
  { value: 'all', label: 'Alle' },
  ...products.map(p => ({ value: p, label: p }))
]
const product = ref('all')

const rows = computed(() =>
  product.value === 'all'
    ? roleList.value
    : roleList.value.filter(r => r.product === product.value)
)

// ---- edit / create --------------------------------------------------------
const editorOpen = ref(false)
// role being edited; null while creating a new one
const editing = ref<Role | null>(null)

function openEditor(role: Role | null) {
  editing.value = role
  editorOpen.value = true
}

function saveRole(value: RoleDraft) {
  const role = editing.value
  if (role) {
    Object.assign(role, value)
  } else {
    const id = Math.max(0, ...roleList.value.map(r => r.id)) + 1
    roleList.value.push({ id, ...value })
  }
  $q.notify({
    message: role
      ? `Rolle „${value.name}“ gespeichert`
      : `Rolle „${value.name}“ angelegt`
  })
}

// ---- delete ---------------------------------------------------------------
async function deleteRoles(targets: readonly Role[]) {
  if (targets.length === 0) return
  const single = targets.length === 1 ? targets[0] : undefined
  const ok = await confirm({
    title: single ? 'Rolle löschen?' : `${targets.length} Rollen löschen?`,
    message: single
      ? `Die Rolle „${single.name}“ wird gelöscht. Benutzer mit dieser Rolle verlieren die zugehörigen Rechte. Das kann nicht rückgängig gemacht werden.`
      : `Die Rollen ${targets.map(r => `„${r.name}“`).join(', ')} werden gelöscht. Benutzer mit diesen Rollen verlieren die zugehörigen Rechte. Das kann nicht rückgängig gemacht werden.`,
    icon: 'delete',
    confirmLabel: 'Löschen',
    destructive: true
  })
  if (!ok) return

  const ids = new Set(targets.map(r => r.id))
  roleList.value = roleList.value.filter(r => !ids.has(r.id))
  selection.value = selection.value.filter(r => !ids.has(r.id))
  $q.notify({
    message: single
      ? `Rolle „${single.name}“ gelöscht`
      : `${targets.length} Rollen gelöscht`
  })
}

const columns: QTableColumn<Role>[] = [
  { name: 'name', label: 'Name', field: 'name', align: 'left', sortable: true },
  {
    name: 'description',
    label: 'Beschreibung',
    field: 'description',
    align: 'left'
  },
  { name: 'code', label: 'Code', field: 'code', align: 'left' },
  {
    name: 'product',
    label: 'Produkt',
    field: 'product',
    align: 'left',
    sortable: true
  },
  { name: 'isDefault', label: 'Standard', field: 'isDefault', align: 'center' },
  { name: 'actions', label: 'Aktionen', field: 'id', align: 'right' }
]
</script>

<style lang="scss">
.roles__body {
  display: flex;
  overflow: hidden !important;
}
.roles__table {
  flex: 1 1 auto;
  min-height: 0;
  max-height: 100%;
}
.roles__search {
  width: 240px;
}
</style>
