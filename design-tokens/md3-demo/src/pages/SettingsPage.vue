<template>
  <FullHeightPage>
    <PaneSplitter storage-key="settings" :initial="38" :limits="[25, 60]">
      <template #before>
        <DetailPane title="Darstellung">
          <q-list>
            <q-item-label header>Skalierung</q-item-label>
            <q-item class="settings__scale">
              <q-item-section avatar><q-icon name="zoom_in" /></q-item-section>
              <q-item-section>
                <q-item-label
                  >Seitenskalierung
                  <span class="text-on-surface-variant" data-page-scale-value>{{
                    percent(scaleDraft)
                  }}</span></q-item-label
                >
                <q-item-label caption
                  >Vergrößert oder verkleinert die ganze Oberfläche (Text,
                  Symbole, Abstände)</q-item-label
                >
                <div class="row items-center no-wrap q-gutter-x-sm">
                  <q-btn
                    flat
                    round
                    icon="remove"
                    aria-label="Kleiner"
                    :disable="pageScale <= PAGE_SCALE.min"
                    @click="setPageScale(pageScale - PAGE_SCALE.step)"
                  />
                  <!-- applied on release: zooming while dragging would move
                       the slider away under the pointer -->
                  <q-slider
                    v-model="scaleDraft"
                    class="col"
                    :min="PAGE_SCALE.min"
                    :max="PAGE_SCALE.max"
                    :step="PAGE_SCALE.step"
                    :markers="0.1"
                    label
                    :label-value="percent(scaleDraft)"
                    aria-label="Seitenskalierung"
                    data-page-scale
                    @change="setPageScale"
                  />
                  <q-btn
                    flat
                    round
                    icon="add"
                    aria-label="Größer"
                    :disable="pageScale >= PAGE_SCALE.max"
                    @click="setPageScale(pageScale + PAGE_SCALE.step)"
                  />
                </div>
              </q-item-section>
            </q-item>
            <q-item>
              <q-item-section avatar
                ><q-icon name="format_size"
              /></q-item-section>
              <q-item-section>
                <q-item-label>Schriftgröße</q-item-label>
                <q-item-label caption
                  >Nur der Text, wie die Schriftgröße unter
                  Android</q-item-label
                >
                <q-btn-toggle
                  :model-value="textSize"
                  spread
                  no-caps
                  outline
                  class="settings__text-size q-mt-sm"
                  toggle-color="secondary-container"
                  toggle-text-color="on-secondary-container"
                  :options="textSizeOptions"
                  data-text-size
                  @update:model-value="setTextSize"
                >
                  <template v-for="t in TEXT_SIZES" :key="t.value" #[t.value]>
                    <div class="column items-center">
                      <span
                        class="settings__text-sample"
                        :style="{ fontSize: `${t.factor * 20}px` }"
                        aria-hidden="true"
                        >Aa</span
                      >
                      <span>{{ t.label }}</span>
                    </div>
                  </template>
                </q-btn-toggle>
              </q-item-section>
            </q-item>

            <q-separator spaced />
            <q-item-label header>Kompakte Darstellung (dense)</q-item-label>
            <q-item-label caption class="settings__hint">
              Setzt die Eigenschaft <code>dense</code> als Standard für alle
              Quasar-Komponenten der Gruppe. Ein im Code gesetztes
              <code>dense</code> hat Vorrang.
            </q-item-label>
            <q-item tag="label" clickable class="settings__all">
              <q-item-section avatar
                ><q-icon name="density_small"
              /></q-item-section>
              <q-item-section>
                <q-item-label class="text-title-small"
                  >Alle kompakt (dense all)</q-item-label
                >
                <q-item-label caption
                  >{{ denseCount }} von {{ groups.length }} Gruppen
                  kompakt</q-item-label
                >
              </q-item-section>
              <q-item-section side>
                <q-toggle
                  :model-value="all"
                  toggle-indeterminate
                  aria-label="Alle kompakt"
                  data-dense-all
                  @update:model-value="setAll(all !== true)"
                />
              </q-item-section>
            </q-item>
            <q-separator spaced />
            <q-item v-for="g in groups" :key="g.id" tag="label" clickable>
              <q-item-section avatar><q-icon :name="g.icon" /></q-item-section>
              <q-item-section>
                <q-item-label>{{ g.label }}</q-item-label>
                <q-item-label caption>{{ g.names.join(', ') }}</q-item-label>
              </q-item-section>
              <q-item-section side>
                <q-toggle
                  :model-value="state[g.id] === true"
                  :aria-label="`${g.label} kompakt`"
                  :data-dense-group="g.id"
                  @update:model-value="(v: boolean) => set(g.id, v)"
                />
              </q-item-section>
            </q-item>
          </q-list>

          <template #footer>
            <div class="row justify-end">
              <q-btn
                flat
                color="primary"
                icon="restart_alt"
                label="Zurücksetzen"
                :disable="all === false && isDefault"
                @click="resetAll"
              />
            </div>
          </template>
        </DetailPane>
      </template>

      <template #after>
        <!-- live preview: none of these set `dense`, they follow the settings -->
        <DetailPane title="Vorschau" body-class="settings__preview">
          <section>
            <div class="settings__label">Buttons</div>
            <div class="row q-gutter-sm items-center">
              <q-btn color="primary" icon="add" label="Neu" />
              <q-btn outline color="primary" label="Abbrechen" />
              <q-btn round flat icon="edit" aria-label="Bearbeiten" />
              <q-btn-dropdown color="primary" label="Aktionen">
                <q-list>
                  <q-item v-close-popup clickable
                    ><q-item-section>Kopieren</q-item-section></q-item
                  >
                  <q-item v-close-popup clickable
                    ><q-item-section>Löschen</q-item-section></q-item
                  >
                </q-list>
              </q-btn-dropdown>
              <q-btn-toggle
                v-model="period"
                outline
                no-caps
                toggle-color="secondary-container"
                toggle-text-color="on-secondary-container"
                :options="[
                  { value: 'd', label: 'Tag' },
                  { value: 'w', label: 'Woche' },
                  { value: 'm', label: 'Monat' }
                ]"
              />
            </div>
          </section>

          <section>
            <div class="settings__label">Eingabefelder</div>
            <div class="row q-col-gutter-sm">
              <q-input
                v-model="text"
                outlined
                label="Outlined"
                class="col-12 col-sm-6"
              />
              <q-input
                v-model="text"
                filled
                label="Filled"
                class="col-12 col-sm-6"
              />
              <q-select
                v-model="store"
                outlined
                label="Filiale"
                :options="stores"
                class="col-12 col-sm-6"
              />
              <q-file
                v-model="file"
                outlined
                label="Datei"
                class="col-12 col-sm-6"
              >
                <template #prepend><q-icon name="attach_file" /></template>
              </q-file>
            </div>
          </section>

          <section>
            <div class="settings__label">Auswahl &amp; Slider</div>
            <div class="row items-center q-gutter-md">
              <q-checkbox v-model="check" label="Checkbox" />
              <q-toggle v-model="check" label="Toggle" />
              <q-radio v-model="radio" val="a" label="Option A" />
              <q-radio v-model="radio" val="b" label="Option B" />
            </div>
            <q-option-group
              v-model="radio"
              inline
              :options="[
                { value: 'a', label: 'Gruppe A' },
                { value: 'b', label: 'Gruppe B' }
              ]"
            />
            <q-slider
              v-model="slider"
              :min="0"
              :max="100"
              label
              class="q-mt-sm"
            />
            <q-range v-model="range" :min="0" :max="100" label />
          </section>

          <section>
            <div class="settings__label">Listen</div>
            <q-list bordered class="rounded-borders">
              <q-item v-for="c in previewClients" :key="c.id" clickable>
                <q-item-section avatar
                  ><q-icon name="point_of_sale"
                /></q-item-section>
                <q-item-section>
                  <q-item-label>{{ c.store }} · {{ c.name }}</q-item-label>
                  <q-item-label caption>{{ c.id }}</q-item-label>
                </q-item-section>
              </q-item>
              <q-expansion-item icon="settings" label="Erweitert">
                <q-item
                  ><q-item-section>Inhalt der Gruppe</q-item-section></q-item
                >
              </q-expansion-item>
            </q-list>
          </section>

          <section>
            <div class="settings__label">Tabellen</div>
            <q-table
              :rows="previewClients"
              :columns="columns"
              row-key="id"
              flat
              bordered
              hide-bottom
              :pagination="{ rowsPerPage: 0 }"
            />
            <q-markup-table flat bordered class="q-mt-sm">
              <thead
                ><tr
                  ><th class="text-left">Paket</th
                  ><th class="text-left">Version</th></tr
                ></thead
              >
              <tbody>
                <tr><td>POS Core</td><td>4.0.1</td></tr>
                <tr><td>Payment Bridge</td><td>2.1.3</td></tr>
              </tbody>
            </q-markup-table>
          </section>

          <section>
            <div class="settings__label">Chips, Tabs, Baum</div>
            <div class="row q-gutter-xs">
              <q-chip icon="event" label="Assist" clickable />
              <q-chip v-model:selected="chipSelected" label="Filter" />
              <q-chip removable label="Input" />
            </div>
            <q-tabs v-model="tab" align="left" class="q-mt-sm">
              <q-tab name="a" icon="mail" label="Mails" />
              <q-tab name="b" icon="alarm" label="Wecker" />
              <q-tab name="c" icon="movie" label="Filme" />
            </q-tabs>
            <q-tree
              :nodes="tree"
              node-key="id"
              default-expand-all
              class="q-mt-sm"
            />
          </section>

          <section>
            <div class="settings__label">Banner, Bar, Editor</div>
            <q-banner class="bg-surface-container-high rounded-borders">
              <template #avatar
                ><q-icon name="info" color="primary"
              /></template>
              Neue Softwareversion 4.0.1 verfügbar.
              <template #action
                ><q-btn flat color="primary" label="Details"
              /></template>
            </q-banner>
            <q-bar class="bg-surface-container-highest q-mt-sm rounded-borders">
              <q-icon name="laptop" />
              <div>Fensterleiste</div>
              <q-space />
              <q-btn flat round icon="close" aria-label="Schließen" />
            </q-bar>
            <q-editor v-model="editor" class="q-mt-sm" min-height="4rem" />
          </section>
        </DetailPane>
      </template>
    </PaneSplitter>
  </FullHeightPage>
</template>

<script setup lang="ts">
import { computed, ref, watch } from 'vue'
import type { QTableColumn } from 'quasar'

import DetailPane from '@/components/DetailPane.vue'
import FullHeightPage from '@/components/FullHeightPage.vue'
import PaneSplitter from '@/components/PaneSplitter.vue'
import { useDensity } from '@/composables/useDensity'
import { PAGE_SCALE, TEXT_SIZES, useScale } from '@/composables/useScale'
import { clients } from '@/data/demo'
import type { Client } from '@/data/demo'

const { groups, state, all, set, setAll } = useDensity()
const denseCount = computed(
  () => groups.filter(g => state[g.id] === true).length
)

const {
  pageScale,
  textSize,
  setPageScale,
  setTextSize,
  isDefault,
  reset: resetScale
} = useScale()
// slider position while dragging; the scale follows on release
const scaleDraft = ref(pageScale.value)
watch(pageScale, v => {
  scaleDraft.value = v
})
const percent = (v: number) => `${Math.round(v * 100)} %`
const textSizeOptions = TEXT_SIZES.map(t => ({
  value: t.value,
  slot: t.value,
  'aria-label': t.label
}))

function resetAll() {
  setAll(false)
  resetScale()
}

const period = ref('w')
const text = ref('Quasar')
const stores = [...new Set(clients.map(c => c.store))]
const store = ref(stores[0] ?? null)
const file = ref<File | null>(null)
const check = ref(true)
const radio = ref('a')
const slider = ref(40)
const range = ref({ min: 20, max: 70 })
const chipSelected = ref(true)
const tab = ref('a')
const editor = ref('Kurzer <b>Hinweistext</b> für die Kasse.')

const previewClients = clients.slice(0, 3)
const columns: QTableColumn<Client>[] = [
  { name: 'id', label: 'Kassen-ID', field: 'id', align: 'left' },
  { name: 'store', label: 'Filiale', field: 'store', align: 'left' },
  { name: 'version', label: 'Software', field: 'version', align: 'left' }
]
const tree = [
  {
    id: 'at',
    label: 'Land AT',
    icon: 'flag',
    children: [
      { id: 'w', label: 'Wien Mitte', icon: 'store' },
      { id: 'g', label: 'Graz Annenstraße', icon: 'store' }
    ]
  }
]
</script>

<style lang="scss">
.settings__all {
  margin-top: 8px;
}
.settings__hint {
  padding: 0 16px 8px;
}
.settings__scale .q-slider {
  min-width: 0;
}
.settings__text-size .q-btn {
  padding-top: 6px;
  padding-bottom: 6px;
}
.settings__text-sample {
  line-height: 1.2;
  font-weight: 500;
}
.settings__preview {
  padding: 8px 16px 24px;

  > section {
    padding: 12px 0;
  }
}
.settings__label {
  font-size: var(--md-sys-typescale-title-small-size, 0.875rem);
  font-weight: 500;
  margin-bottom: 8px;
  color: var(--md-sys-color-on-surface-variant, inherit);
}
</style>
