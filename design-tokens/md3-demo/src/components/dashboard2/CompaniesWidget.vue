<template>
  <!-- the only widget that changes the shared state: selects the company -->
  <DashboardWidget title="Unternehmen" icon="domain">
    <template #actions>
      <q-btn
        flat
        round
        dense
        icon="refresh"
        color="primary"
        aria-label="Unternehmen neu laden"
        :disable="companiesLoading"
        @click="reload"
      >
        <q-tooltip>Neu laden</q-tooltip>
      </q-btn>
    </template>

    <template v-if="companies.length > 0">
      <div class="text-title-large text-center q-mb-md">
        Anzahl Unternehmen: {{ companies.length }}
      </div>
      <q-select
        :model-value="selectedCompany"
        :options="companies"
        option-label="displayName"
        option-value="id"
        label="Unternehmen"
        outlined
        dense
        @update:model-value="selectCompany"
      />
      <div class="text-label-large text-primary q-mt-md q-mb-xs">Statistik</div>
      <div class="text-body-medium">
        <div>Anzahl Filialen: {{ show(stats?.nrOfStores) }}</div>
        <div>
          Anzahl User aktiv / deaktiviert: {{ show(stats?.nrOfUsers) }} /
          {{ show(stats?.nrOfUsersDisabled) }}
        </div>
        <div>Anzahl Rollen: {{ show(stats?.nrOfRoles) }}</div>
      </div>
    </template>
    <div
      v-else-if="!companiesLoading"
      class="full-height flex flex-center text-on-surface-variant"
    >
      Keine Unternehmen vorhanden
    </div>

    <q-inner-loading :showing="companiesLoading || dataLoading">
      <q-spinner color="primary" size="40px" />
    </q-inner-loading>
  </DashboardWidget>
</template>

<script setup lang="ts">
import DashboardWidget from '@/components/DashboardWidget.vue'
import { useDashboardData } from '@/composables/useDashboardData'

const {
  companies,
  selectedCompany,
  stats,
  companiesLoading,
  dataLoading,
  selectCompany,
  reload
} = useDashboardData()

// '-' while loading or when the statistics failed
const show = (value: number | undefined) =>
  value === undefined ? '-' : value.toLocaleString('de-AT')
</script>
