<template>
  <DashboardWidget title="Software-Rollouts" icon="system_update">
    <template v-if="rollouts.length > 0">
      <div v-for="r in rollouts" :key="r.label" class="q-mb-md">
        <div class="row text-body-medium q-mb-xs">
          <span class="col">{{ r.version }} · {{ r.label }}</span>
          <span class="text-label-large">{{ r.done }} / {{ r.total }}</span>
        </div>
        <q-linear-progress
          :value="r.done / r.total"
          :color="r.done === r.total ? 'positive' : 'primary'"
          rounded
          size="6px"
          :aria-label="`${r.label}: ${r.done} von ${r.total}`"
        />
      </div>
    </template>
    <div
      v-else-if="!dataLoading"
      class="full-height flex flex-center text-on-surface-variant"
    >
      Keine Rollouts vorhanden
    </div>
    <q-inner-loading :showing="dataLoading">
      <q-spinner color="primary" size="40px" />
    </q-inner-loading>
  </DashboardWidget>
</template>

<script setup lang="ts">
import { computed } from 'vue'

import DashboardWidget from '@/components/DashboardWidget.vue'
import { useDashboardData } from '@/composables/useDashboardData'

const { info, dataLoading } = useDashboardData()
const rollouts = computed(() => info.value?.rollouts ?? [])
</script>
