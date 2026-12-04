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
          <q-btn color="primary" icon="add" label="Neue Rolle" />
          <q-btn class="md3-tonal" icon="file_download" label="Export" />
          <q-btn flat round icon="refresh" aria-label="Aktualisieren" />
          <q-btn
            flat
            round
            icon="delete"
            aria-label="Löschen"
            :disable="selection.length === 0"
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
            />
            <q-btn
              flat
              round
              dense
              icon="delete"
              :aria-label="`${props.row.name} löschen`"
            />
          </q-td>
        </template>
      </q-table>
    </DetailPane>
  </FullHeightPage>
</template>

<script setup lang="ts">
import { computed, ref } from 'vue'
import type { QTableColumn } from 'quasar'

import DetailPane from '@/components/DetailPane.vue'
import FullHeightPage from '@/components/FullHeightPage.vue'
import { roles } from '@/data/demo'
import type { Role } from '@/data/demo'

const search = ref<string | null>('')
const selection = ref<Role[]>([])
const pagination = ref({
  rowsPerPage: 25,
  sortBy: 'name',
  descending: false,
  page: 1
})

const productOptions = [
  { value: 'all', label: 'Alle' },
  ...[...new Set(roles.map(r => r.product))]
    .sort()
    .map(p => ({ value: p, label: p }))
]
const product = ref('all')

const rows = computed(() =>
  product.value === 'all'
    ? roles
    : roles.filter(r => r.product === product.value)
)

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
