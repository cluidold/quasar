<template>
  <q-page class="demo-page q-pa-md" :style-fn="minHeightPage">
    <div class="row q-col-gutter-xl">
      <div class="col-12 col-md-7">
        <div class="text-title-large demo-section-title">Buttons</div>
        <div class="row q-gutter-sm items-center">
          <q-btn color="primary" label="Filled" />
          <q-btn class="md3-tonal" label="Tonal" />
          <q-btn class="md3-elevated" label="Elevated" />
          <q-btn outline color="primary" label="Outlined" />
          <q-btn flat color="primary" label="Text" />
        </div>
        <div class="row q-gutter-sm items-center q-mt-sm">
          <q-btn color="primary" icon="add" label="Neu" />
          <q-btn
            outline
            color="primary"
            icon-right="arrow_forward"
            label="Weiter"
          />
          <q-btn color="primary" label="Disabled" disable />
          <q-btn round color="primary" icon="edit" aria-label="Bearbeiten" />
          <q-btn round flat icon="favorite_border" aria-label="Favorit" />
          <q-btn
            fab
            color="primary-container"
            text-color="on-primary-container"
            icon="edit"
            aria-label="Verfassen"
          />
          <q-btn
            fab-mini
            color="secondary-container"
            text-color="on-secondary-container"
            icon="add"
            aria-label="Hinzufügen"
          />
        </div>
        <div class="row q-gutter-sm items-center q-mt-sm">
          <q-btn-toggle
            v-model="view"
            outline
            no-caps
            toggle-color="secondary-container"
            toggle-text-color="on-secondary-container"
            :options="[
              { label: 'Tag', value: 'day' },
              { label: 'Woche', value: 'week' },
              { label: 'Monat', value: 'month' }
            ]"
          />
          <q-btn color="negative" label="Löschen" />
          <q-btn color="positive" label="Speichern" />
          <q-btn color="warning" label="Achtung" />
        </div>

        <div class="text-title-large demo-section-title">Overlays</div>
        <div class="row q-gutter-sm items-center">
          <q-btn
            outline
            color="primary"
            label="Dialog"
            data-demo-dialog
            @click="openDialog"
          />
          <q-btn
            outline
            color="primary"
            label="Dialog mit Inhalt"
            data-demo-dialog-form
            @click="renameOpen = true"
          />
          <q-btn
            outline
            color="primary"
            label="Breiter Dialog (90vw)"
            data-demo-dialog-wide
            @click="openWide"
          />
          <q-btn outline color="primary" label="Snackbar" @click="notify" />
          <q-btn
            outline
            color="primary"
            icon-right="arrow_drop_down"
            label="Menü"
          >
            <q-menu>
              <q-list>
                <q-item v-for="n in menu" :key="n" v-close-popup clickable>
                  <q-item-section>{{ n }}</q-item-section>
                </q-item>
              </q-list>
            </q-menu>
          </q-btn>
          <q-btn flat round icon="info" aria-label="Info">
            <q-tooltip>Plain Tooltip</q-tooltip>
          </q-btn>
        </div>

        <div class="text-title-large demo-section-title">Text fields</div>
        <div class="row q-col-gutter-md">
          <div class="col-12 col-sm-6">
            <q-input
              filled
              v-model="name"
              label="Filled"
              hint="Supporting text"
            />
          </div>
          <div class="col-12 col-sm-6">
            <q-input
              outlined
              v-model="name"
              label="Outlined"
              hint="Supporting text"
            />
          </div>
          <div class="col-12 col-sm-6">
            <q-select
              outlined
              v-model="city"
              :options="['Wien', 'Graz', 'Linz', 'Salzburg']"
              label="Select"
            />
          </div>
          <div class="col-12 col-sm-6">
            <q-input
              outlined
              v-model="mail"
              label="E-Mail"
              :error="!mail.includes('.')"
              error-message="Ungültige Adresse"
            >
              <template #prepend><q-icon name="mail" /></template>
            </q-input>
          </div>
        </div>

        <div class="text-title-large demo-section-title">Selection</div>
        <div class="row q-gutter-md items-center">
          <q-checkbox v-model="check" label="Checkbox" />
          <q-radio v-model="radio" val="a" label="Option A" />
          <q-radio v-model="radio" val="b" label="Option B" />
        </div>
        <div class="row q-gutter-md items-center">
          <q-toggle v-model="wifi" label="WLAN" />
          <q-toggle
            v-model="bluetooth"
            checked-icon="check"
            unchecked-icon="close"
            label="Bluetooth"
          />
        </div>
        <q-slider v-model="volume" class="q-mt-md" label :min="0" :max="100" />
        <q-linear-progress :value="volume / 100" class="q-mt-md" />
      </div>

      <div class="col-12 col-md-5">
        <div class="text-title-large demo-section-title">Cards</div>
        <q-card>
          <q-card-section>
            <div class="text-h6">Elevated Card</div>
            <div class="text-subtitle2 text-on-surface-variant">Subhead</div>
          </q-card-section>
          <q-card-section class="q-pt-none text-body2">
            Karten, Felder und Buttons folgen dem gewählten Farbschema – in Hell
            und Dunkel.
          </q-card-section>
          <q-card-actions align="right">
            <q-btn flat color="primary" label="Abbrechen" />
            <q-btn color="primary" label="Speichern" />
          </q-card-actions>
        </q-card>
        <div class="row q-col-gutter-sm q-mt-xs">
          <div class="col-6">
            <q-card flat bordered class="q-pa-md">Outlined</q-card>
          </div>
          <div class="col-6">
            <q-card flat class="md3-filled q-pa-md">Filled</q-card>
          </div>
        </div>

        <div class="text-title-large demo-section-title"
          >Chips &amp; Badges</div
        >
        <div class="row q-gutter-xs items-center">
          <q-chip clickable icon="event" label="Assist" />
          <q-chip v-model:selected="filter" label="Filter" />
          <q-chip removable label="Input" />
          <q-btn
            flat
            round
            icon="notifications"
            aria-label="Benachrichtigungen"
          >
            <q-badge floating color="negative" label="3" />
          </q-btn>
        </div>

        <div class="text-title-large demo-section-title">Tabs &amp; List</div>
        <q-tabs v-model="tab" align="justify" class="text-primary">
          <q-tab name="mails" icon="mail" label="Mails" />
          <q-tab name="alarms" icon="alarm" label="Wecker" />
          <q-tab name="movies" icon="movie" label="Filme" />
        </q-tabs>
        <q-list>
          <q-item v-for="item in list" :key="item.title" clickable>
            <q-item-section avatar>
              <q-avatar
                color="primary-container"
                text-color="on-primary-container"
              >
                {{ item.title[0] }}
              </q-avatar>
            </q-item-section>
            <q-item-section>
              <q-item-label>{{ item.title }}</q-item-label>
              <q-item-label caption>{{ item.caption }}</q-item-label>
            </q-item-section>
            <q-item-section side>{{ item.time }}</q-item-section>
          </q-item>
        </q-list>
      </div>
    </div>

    <!-- AppDialog in the template: own content in the default slot -->
    <AppDialog
      v-model="renameOpen"
      title="Kasse umbenennen"
      :actions="[
        { label: 'Abbrechen', variant: 'outline' },
        {
          label: 'Speichern',
          value: 'save',
          variant: 'filled',
          disable: newName.trim() === ''
        }
      ]"
      @ok="renamed"
    >
      <p class="q-mt-none">Der Name erscheint in Listen und auf dem Bon.</p>
      <q-input v-model="newName" outlined label="Name der Kasse" autofocus />
    </AppDialog>
  </q-page>
</template>

<script setup>
import { ref } from 'vue'
import { useQuasar } from 'quasar'

import AppDialog from '@/components/AppDialog.vue'
import { useAppDialog } from '@/composables/useAppDialog'
import { minHeightPage } from '@/composables/useScale'

const $q = useQuasar()
const { alert, confirm } = useAppDialog()

const view = ref('week')
const name = ref('Quasar')
const city = ref('Wien')
const mail = ref('max@')
const check = ref(true)
const radio = ref('a')
const wifi = ref(true)
const bluetooth = ref(false)
const volume = ref(40)
const filter = ref(true)
const tab = ref('mails')

const menu = ['Rückgängig', 'Wiederholen', 'Ausschneiden', 'Kopieren']
const list = [
  { title: 'Anna Berger', caption: 'Projekt-Update', time: '10:24' },
  { title: 'Daniel Huber', caption: 'Termin morgen', time: 'Gestern' },
  { title: 'Lena Maier', caption: 'Design-Review', time: 'Mo' }
]

// AppDialog from code: resolves true / false
async function openDialog() {
  const discard = await confirm({
    title: 'Änderungen verwerfen?',
    message: 'Nicht gespeicherte Änderungen gehen verloren.',
    confirmLabel: 'Verwerfen',
    destructive: true
  })
  if (discard) $q.notify({ message: 'Änderungen verworfen' })
}

// any CSS width; Quasar's 560px limit does not apply
function openWide() {
  alert({
    title: 'Breiter Dialog',
    message:
      "Dieser Dialog ist 90 % der Fensterbreite breit: width: '90vw'.\nZ. B. für Tabellen oder Vorschauen.",
    width: '90vw'
  })
}

const renameOpen = ref(false)
const newName = ref('Kasse 1')
function renamed() {
  $q.notify({ message: `Umbenannt in „${newName.value.trim()}“` })
}

function notify() {
  $q.notify({
    message: 'Nachricht archiviert',
    actions: [{ label: 'Rückgängig' }]
  })
}
</script>
