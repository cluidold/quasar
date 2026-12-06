<template>
  <!-- Einstellungen → Suche: how the client lists search; live preview -->
  <PaneSplitter storage-key="settings-search" :initial="38" :limits="[25, 60]">
    <template #before>
      <DetailPane title="Sucheinstellungen">
        <q-list>
          <q-item-label header>Suchtext</q-item-label>
          <q-item>
            <q-item-section avatar
              ><q-icon name="manage_search"
            /></q-item-section>
            <q-item-section>
              <q-item-label>Suchmodus</q-item-label>
              <q-option-group
                v-model="settings.mode"
                :options="modeOptions"
                type="radio"
                data-setting-search-mode
              />
              <q-item-label caption>{{ modeHint }}</q-item-label>
            </q-item-section>
          </q-item>
          <q-item tag="label" clickable>
            <q-item-section avatar
              ><q-icon name="text_fields"
            /></q-item-section>
            <q-item-section>
              <q-item-label>Groß-/Kleinschreibung beachten</q-item-label>
              <q-item-label caption>„wien“ findet „Wien“ nur ohne</q-item-label>
            </q-item-section>
            <q-item-section side>
              <q-toggle
                v-model="settings.caseSensitive"
                aria-label="Groß-/Kleinschreibung beachten"
              />
            </q-item-section>
          </q-item>
          <q-item tag="label" clickable>
            <q-item-section avatar><q-icon name="abc" /></q-item-section>
            <q-item-section>
              <q-item-label>Akzente und Umlaute ignorieren</q-item-label>
              <q-item-label caption
                >„monckeberg“ findet „Mönckebergstraße“</q-item-label
              >
            </q-item-section>
            <q-item-section side>
              <q-toggle
                v-model="settings.ignoreAccents"
                aria-label="Akzente und Umlaute ignorieren"
              />
            </q-item-section>
          </q-item>
          <q-item>
            <q-item-section avatar><q-icon name="short_text" /></q-item-section>
            <q-item-section>
              <q-item-label
                >Suchen ab {{ settings.minChars }} Zeichen</q-item-label
              >
              <q-slider
                v-model="settings.minChars"
                :min="1"
                :max="4"
                :step="1"
                markers
                label
                aria-label="Mindestanzahl Zeichen"
              />
            </q-item-section>
          </q-item>

          <q-separator spaced />
          <q-item-label header>Durchsuchte Felder</q-item-label>
          <q-item>
            <q-item-section avatar
              ><q-icon name="view_column"
            /></q-item-section>
            <q-item-section>
              <q-option-group
                :model-value="settings.fields"
                :options="fieldOptions"
                type="checkbox"
                inline
                data-setting-search-fields
                @update:model-value="setFields"
              />
              <q-item-label caption>Mindestens ein Feld</q-item-label>
            </q-item-section>
          </q-item>

          <q-separator spaced />
          <q-item-label header>Ergebnisse</q-item-label>
          <q-item>
            <q-item-section avatar><q-icon name="timer" /></q-item-section>
            <q-item-section>
              <q-item-label>Suchen während der Eingabe nach</q-item-label>
              <q-btn-toggle
                v-model="settings.debounce"
                :options="debounceOptions"
                outline
                no-caps
                spread
                class="q-mt-sm"
                toggle-color="secondary-container"
                toggle-text-color="on-secondary-container"
              />
            </q-item-section>
          </q-item>
          <q-item>
            <q-item-section avatar
              ><q-icon name="format_list_numbered"
            /></q-item-section>
            <q-item-section>
              <q-item-label>Einträge pro Seite in der Kassenliste</q-item-label>
              <q-btn-toggle
                v-model="settings.rowsPerPage"
                :options="rowsOptions"
                outline
                no-caps
                spread
                class="q-mt-sm"
                toggle-color="secondary-container"
                toggle-text-color="on-secondary-container"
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
      <!-- the same search the client lists use -->
      <DetailPane
        :title="`Vorschau: ${found.length} von ${clients.length} Kassen`"
        body-class="settings-search__results"
      >
        <template #actions>
          <q-btn
            flat
            color="primary"
            icon="open_in_new"
            label="In der Kassenliste"
            to="/kassen"
          />
        </template>
        <template #toolbar>
          <q-input
            v-model="input"
            outlined
            clearable
            placeholder="Suchtext, z. B. wien, 10.2, 4.0"
            :hint="
              tooShort
                ? `Mindestens ${settings.minChars} Zeichen, bis dahin ungefiltert`
                : undefined
            "
            data-search-preview
          >
            <template #prepend><q-icon name="search" /></template>
          </q-input>
        </template>
        <q-list separator>
          <q-item v-for="c in found" :key="c.id" data-search-result>
            <q-item-section avatar
              ><q-icon name="point_of_sale"
            /></q-item-section>
            <q-item-section>
              <q-item-label>{{ c.store }} · {{ c.name }}</q-item-label>
              <q-item-label caption
                >{{ c.id }} · {{ c.ip }} · Software
                {{ c.version }}</q-item-label
              >
            </q-item-section>
          </q-item>
          <q-item v-if="found.length === 0">
            <q-item-section class="text-on-surface-variant"
              >Keine Treffer</q-item-section
            >
          </q-item>
        </q-list>
      </DetailPane>
    </template>
  </PaneSplitter>
</template>

<script setup lang="ts">
import { computed } from 'vue'

import DetailPane from '@/components/DetailPane.vue'
import PaneSplitter from '@/components/PaneSplitter.vue'
import {
  DEBOUNCE_OPTIONS,
  ROWS_PER_PAGE_OPTIONS,
  SEARCH_FIELDS,
  SEARCH_MODES,
  matchClient,
  useClientSearch,
  useSearchSettings
} from '@/composables/useSearchSettings'
import type { SearchField } from '@/composables/useSearchSettings'
import { clients } from '@/data/demo'

const { settings, reset, defaults } = useSearchSettings()
const { input, query, tooShort } = useClientSearch()

const modeOptions = SEARCH_MODES.map(({ value, label }) => ({ value, label }))
const modeHint = computed(
  () => SEARCH_MODES.find(m => m.value === settings.mode)?.hint ?? ''
)
const fieldOptions = SEARCH_FIELDS.map(({ value, label }) => ({
  value,
  label
}))
const debounceOptions = DEBOUNCE_OPTIONS.map(ms => ({
  value: ms,
  label: ms === 0 ? 'Sofort' : `${String(ms / 1000).replace('.', ',')} s`
}))
const rowsOptions = ROWS_PER_PAGE_OPTIONS.map(n => ({
  value: n,
  label: n === 0 ? 'Alle' : String(n)
}))

// searching in no field would find nothing: keep the last one
function setFields(value: SearchField[]) {
  if (value.length > 0) settings.fields = value
}

const isDefault = computed(
  () => JSON.stringify(settings) === JSON.stringify(defaults)
)

const found = computed(() => clients.filter(c => matchClient(c, query.value)))
</script>

<style lang="scss">
.settings-search__results {
  padding: 0;
}
</style>
