<template>
  <!-- Request logfiles of a client: optional file name filter and start
       date. Emits "request" with the entered values; cancelling emits
       nothing.

       <q-btn label="Logfiles anfordern" @click="open = true" />
       <LogfileRequestDialog v-model="open" @request="send" />

       async function send(value: LogfileRequest) {
         await api.requestLogfiles(clientId, value)
       } -->
  <AppDialog
    v-model="model"
    title="Logfiles anfordern"
    :actions="[
      { label: 'Abbrechen', variant: 'outline' },
      {
        label: 'Anfordern',
        value: request,
        variant: 'filled',
        disable: !!dateFrom && !isValidDate(dateFrom)
      }
    ]"
    class="logfile-request-dialog"
    @ok="(value: LogfileRequest) => emit('request', value)"
  >
    <p>
      Hier kann die Anfrage der Logfiles angepasst und eingeschränkt werden. Mit
      dem Dateiname-Filter wird ein Teil des Dateinamens angegeben: alle
      Dateien, deren Name den Text enthält, werden angefordert.
    </p>
    <p>
      Mit dem Datum wird eingegrenzt, wie alt die Logfiles sein dürfen.
      Standardmäßig werden die letzten 48 Stunden angefordert.
    </p>

    <div class="column q-gutter-y-md q-mt-sm">
      <q-input
        v-model="fileFilter"
        outlined
        clearable
        label="Dateiname-Filter (optional)"
        autofocus
        data-logfile-filter
      >
        <template #prepend><q-icon name="filter_list" /></template>
      </q-input>
      <q-input
        v-model="dateFrom"
        outlined
        clearable
        label="Datum von (optional)"
        mask="##.##.####"
        placeholder="TT.MM.JJJJ"
        :rules="[validDate]"
        hint="Leer: die letzten 48 Stunden"
        data-logfile-date
      >
        <template #prepend><q-icon name="event" /></template>
        <template #append>
          <q-btn flat round icon="calendar_month" aria-label="Datum auswählen">
            <q-popup-proxy
              cover
              transition-show="scale"
              transition-hide="scale"
            >
              <q-date
                v-model="dateFrom"
                mask="DD.MM.YYYY"
                :options="notInFuture"
              >
                <div class="row justify-end">
                  <q-btn
                    v-close-popup
                    flat
                    color="primary"
                    label="OK"
                    no-caps
                  />
                </div>
              </q-date>
            </q-popup-proxy>
          </q-btn>
        </template>
      </q-input>
    </div>
  </AppDialog>
</template>

<script setup lang="ts">
import { computed, ref, watch } from 'vue'
import { date as qDate } from 'quasar'

import AppDialog from '@/components/AppDialog.vue'

export interface LogfileRequest {
  // part of the file name, null = all files
  fileFilter: string | null
  // oldest log date as TT.MM.JJJJ, null = the last 48 hours
  dateFrom: string | null
}

const model = defineModel<boolean>({ default: false })
const emit = defineEmits<{ request: [value: LogfileRequest] }>()

const fileFilter = ref<string | null>(null)
const dateFrom = ref<string | null>(null)

// every opening starts with empty fields
watch(model, open => {
  if (open) {
    fileFilter.value = null
    dateFrom.value = null
  }
})

// TT.MM.JJJJ and a real day (no 31.02.)
function isValidDate(value: string) {
  const match = /^(\d{2})\.(\d{2})\.(\d{4})$/.exec(value)
  if (!match) return false
  const [day, month, year] = match.slice(1).map(Number) as [
    number,
    number,
    number
  ]
  const d = new Date(year, month - 1, day)
  return (
    d.getFullYear() === year &&
    d.getMonth() === month - 1 &&
    d.getDate() === day
  )
}

const validDate = (value: string | null) =>
  !value || isValidDate(value) || 'Datum als TT.MM.JJJJ'

const notInFuture = (day: string) =>
  day <= qDate.formatDate(Date.now(), 'YYYY/MM/DD')

// value of the "Anfordern" action, sent with @ok
const request = computed<LogfileRequest>(() => ({
  fileFilter: fileFilter.value?.trim() || null,
  dateFrom:
    dateFrom.value && isValidDate(dateFrom.value) ? dateFrom.value : null
}))
</script>

<style lang="scss">
.logfile-request-dialog p {
  margin: 0 0 8px;
}
</style>
