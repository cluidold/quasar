<template>
  <!-- Einstellungen → Allgemein: language, start page and navigation
       style; live preview -->
  <PaneSplitter storage-key="settings-general" :initial="38" :limits="[25, 60]">
    <template #before>
      <DetailPane title="Allgemein">
        <q-list>
          <q-item-label header>Sprache</q-item-label>
          <q-item>
            <q-item-section avatar><q-icon name="translate" /></q-item-section>
            <q-item-section>
              <q-select
                v-model="settings.language"
                :options="languageOptions"
                emit-value
                map-options
                outlined
                label="Sprache"
                data-setting-language
              />
              <q-item-label caption class="q-mt-xs">
                Texte der Quasar-Komponenten: Tabellen, Datumsauswahl, Dialoge,
                Editor. Die Texte dieser Demo selbst sind nur auf Deutsch
                vorhanden.
              </q-item-label>
            </q-item-section>
          </q-item>

          <q-separator spaced />
          <q-item-label header>Start</q-item-label>
          <q-item>
            <q-item-section avatar><q-icon name="home" /></q-item-section>
            <q-item-section>
              <q-select
                v-model="settings.startPage"
                :options="startPageOptions"
                emit-value
                map-options
                outlined
                label="Startseite"
                data-setting-start-page
              >
                <template #option="scope">
                  <q-item v-bind="scope.itemProps">
                    <q-item-section avatar
                      ><q-icon :name="scope.opt.icon"
                    /></q-item-section>
                    <q-item-section>{{ scope.opt.label }}</q-item-section>
                  </q-item>
                </template>
              </q-select>
              <q-item-label caption class="q-mt-xs">
                Seite, die beim Öffnen der App angezeigt wird
              </q-item-label>
            </q-item-section>
          </q-item>

          <q-separator spaced />
          <q-item-label header>Navigation</q-item-label>
          <q-item tag="label">
            <q-item-section avatar><q-icon name="menu_open" /></q-item-section>
            <q-item-section>
              <q-item-label>Gruppen als Abschnitte</q-item-label>
              <q-item-label caption>
                {{
                  sections
                    ? 'Neu: jede Gruppe hat ein Label, ihre Seiten stehen direkt darunter'
                    : 'Alt: Gruppen als Untermenüs zum Auf- und Zuklappen'
                }}
              </q-item-label>
            </q-item-section>
            <q-item-section side>
              <q-toggle
                v-model="sections"
                aria-label="Gruppen als Abschnitte"
                data-setting-navigation-style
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
              :disable="isDefault"
              @click="reset"
            />
          </div>
        </template>
      </DetailPane>
    </template>

    <template #after>
      <!-- Quasar texts that follow the language -->
      <DetailPane title="Vorschau" body-class="settings__preview">
        <section>
          <div class="settings__label">Datumsauswahl</div>
          <q-date v-model="date" minimal class="settings__date" />
        </section>
        <section>
          <div class="settings__label">Tabelle mit Seitenwechsel</div>
          <q-table
            :rows="clients"
            :columns="columns"
            row-key="id"
            flat
            bordered
            :pagination="{ rowsPerPage: 3 }"
            :rows-per-page-options="[3, 10, 0]"
            data-language-preview
          />
        </section>
        <section>
          <div class="settings__label">Dialog</div>
          <q-btn
            outline
            color="primary"
            icon="chat_bubble_outline"
            label="Dialog öffnen"
            @click="openDialog"
          />
        </section>
      </DetailPane>
    </template>
  </PaneSplitter>
</template>

<script setup lang="ts">
import { computed, ref } from 'vue'
import { useQuasar } from 'quasar'
import type { QTableColumn } from 'quasar'

import DetailPane from '@/components/DetailPane.vue'
import PaneSplitter from '@/components/PaneSplitter.vue'
import {
  GENERAL_DEFAULTS,
  LANGUAGES,
  START_PAGES,
  useGeneralSettings
} from '@/composables/useGeneralSettings'
import { clients } from '@/data/demo'
import type { Client } from '@/data/demo'

const $q = useQuasar()
const { settings, reset } = useGeneralSettings()

const languageOptions = LANGUAGES.map(({ value, label }) => ({ value, label }))
const startPageOptions = START_PAGES.map(p => ({
  value: p.to,
  label: p.label,
  icon: p.icon
}))
const isDefault = computed(
  () =>
    settings.language === GENERAL_DEFAULTS.language &&
    settings.startPage === GENERAL_DEFAULTS.startPage &&
    settings.navigationStyle === GENERAL_DEFAULTS.navigationStyle
)
// the switch: on = sections (new drawer), off = submenus (old drawer)
const sections = computed({
  get: () => settings.navigationStyle === 'sections',
  set: (value: boolean) => {
    settings.navigationStyle = value ? 'sections' : 'submenus'
  }
})

const date = ref('2026/12/04')
const columns: QTableColumn<Client>[] = [
  { name: 'id', label: 'Kassen-ID', field: 'id', align: 'left' },
  { name: 'store', label: 'Filiale', field: 'store', align: 'left' }
]

// OK / Cancel come from the language pack
function openDialog() {
  $q.dialog({
    title: 'Dialog',
    message: 'Die Buttons sind in der gewählten Sprache beschriftet.',
    cancel: true
  })
}
</script>

<style lang="scss">
.settings__date {
  max-width: 100%;
}
</style>
