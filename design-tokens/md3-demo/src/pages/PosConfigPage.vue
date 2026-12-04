<template>
  <FullHeightPage>
    <!-- 3 columns: two nested splitters, each column scrolls on its own -->
    <PaneSplitter
      storage-key="pos-config-outer"
      :initial="18"
      :limits="[10, 40]"
    >
      <template #before>
        <DetailPane title="Struktur">
          <template #toolbar>
            <q-input
              v-model="structureFilter"
              outlined
              dense
              clearable
              placeholder="Struktur durchsuchen"
            >
              <template #prepend><q-icon name="search" /></template>
            </q-input>
          </template>
          <q-tree
            v-model:selected="structure"
            v-model:expanded="structureExpanded"
            :nodes="structureTree"
            node-key="id"
            :filter="structureFilter ?? ''"
            no-transition
            class="q-pa-sm"
          />
        </DetailPane>
      </template>

      <template #after>
        <PaneSplitter
          storage-key="pos-config-inner"
          :initial="28"
          :limits="[15, 60]"
        >
          <template #before>
            <DetailPane title="Konfiguration">
              <template #toolbar>
                <q-input
                  v-model="configFilter"
                  outlined
                  dense
                  clearable
                  placeholder="Konfiguration durchsuchen"
                >
                  <template #prepend><q-icon name="search" /></template>
                </q-input>
              </template>
              <q-tree
                v-model:selected="configKey"
                v-model:expanded="configExpanded"
                :nodes="configTree"
                node-key="id"
                :filter="configFilter ?? ''"
                no-transition
                class="q-pa-sm"
              />
            </DetailPane>
          </template>

          <template #after>
            <DetailPane
              :title="configKey ? `Werte · ${configKey}` : 'Werte'"
              body-class="pos-config__values"
            >
              <template #actions>
                <q-toggle
                  v-model="showDrafts"
                  label="Entwürfe zeigen"
                  left-label
                  class="q-mr-sm"
                />
              </template>
              <template #toolbar>
                <div class="row items-center q-gutter-sm">
                  <q-btn color="primary" icon="add" label="Neu" />
                  <q-btn
                    flat
                    round
                    icon="content_copy"
                    aria-label="Kopieren"
                    :disable="selection.length === 0"
                  />
                  <q-btn
                    flat
                    round
                    icon="delete"
                    aria-label="Löschen"
                    :disable="selection.length === 0"
                  />
                  <q-space />
                  <q-input
                    v-model="search"
                    outlined
                    dense
                    clearable
                    placeholder="Suche"
                    class="pos-config__search"
                  >
                    <template #append><q-icon name="search" /></template>
                  </q-input>
                </div>
              </template>

              <q-table
                v-model:selected="selection"
                :rows="rows"
                :columns="columns"
                :filter="search ?? ''"
                row-key="id"
                selection="multiple"
                flat
                virtual-scroll
                :rows-per-page-options="[0]"
                hide-pagination
                class="pos-config__table sticky-header-table"
              >
                <template #body-cell-distribution="props">
                  <q-td :props="props">
                    <q-chip
                      dense
                      :icon="DISTRIBUTION[props.value as Distribution]"
                      :label="props.value"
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
                      :aria-label="`Zeile ${props.row.sort} bearbeiten`"
                    />
                    <q-btn
                      flat
                      round
                      dense
                      icon="content_copy"
                      aria-label="Kopieren"
                    />
                    <q-btn
                      flat
                      round
                      dense
                      icon="delete"
                      aria-label="Löschen"
                    />
                  </q-td>
                </template>
              </q-table>

              <template #footer>
                <div
                  class="row items-center justify-end text-body-small q-px-sm"
                >
                  {{ rows.length }} Werte · {{ selection.length }} ausgewählt
                </div>
              </template>
            </DetailPane>
          </template>
        </PaneSplitter>
      </template>
    </PaneSplitter>
  </FullHeightPage>
</template>

<script setup lang="ts">
import { computed, ref } from 'vue'
import type { QTableColumn } from 'quasar'

import DetailPane from '@/components/DetailPane.vue'
import FullHeightPage from '@/components/FullHeightPage.vue'
import PaneSplitter from '@/components/PaneSplitter.vue'
import { configTree, configValues, structureTree } from '@/data/demo'
import type { ConfigValue } from '@/data/demo'

type Distribution = ConfigValue['distribution']
const DISTRIBUTION: Record<Distribution, string> = {
  Global: 'public',
  Spezial: 'tune',
  Entwurf: 'edit_note'
}

const structureFilter = ref<string | null>('')
const structure = ref('AT')
const structureExpanded = ref(['root', 'AT', 'DE'])

const configFilter = ref<string | null>('')
const configKey = ref('Bonsuche/Url')
const configExpanded = ref(['cfg', 'Bonsuche', 'Kassa'])

const showDrafts = ref(false)
const search = ref<string | null>('')
const selection = ref<ConfigValue[]>([])

const rows = computed(() =>
  configValues.filter(v => showDrafts.value || v.distribution !== 'Entwurf')
)

const columns: QTableColumn<ConfigValue>[] = [
  { name: 'name', label: 'Name', field: 'name', align: 'left', sortable: true },
  {
    name: 'value',
    label: 'Wert',
    field: 'value',
    align: 'left',
    sortable: true
  },
  {
    name: 'distribution',
    label: 'Verteilung',
    field: 'distribution',
    align: 'left',
    sortable: true
  },
  { name: 'tags', label: 'Strukturtags', field: 'tags', align: 'left' },
  { name: 'validFrom', label: 'Gültig von', field: 'validFrom', align: 'left' },
  { name: 'validTo', label: 'Gültig bis', field: 'validTo', align: 'left' },
  {
    name: 'sort',
    label: 'Sortierung',
    field: 'sort',
    align: 'right',
    sortable: true
  },
  { name: 'actions', label: 'Aktionen', field: 'id', align: 'right' }
]
</script>

<style lang="scss">
// the table fills the pane body; its own virtual scroll does the scrolling
.pos-config__values {
  display: flex;
  overflow: hidden !important;
}
.pos-config__table {
  flex: 1 1 auto;
  min-height: 0;
  max-height: 100%;
}
.pos-config__search {
  width: 220px;
}
</style>
