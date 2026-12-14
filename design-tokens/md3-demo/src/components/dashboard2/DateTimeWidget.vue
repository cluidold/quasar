<template>
  <!-- independent of the company: no data, no loading -->
  <DashboardWidget title="Datum & Uhrzeit" icon="schedule">
    <div class="column items-center justify-center full-height text-center">
      <div class="text-display-medium dashboard2-clock">{{ time }}</div>
      <div class="text-title-large q-mt-md">{{ weekday }}</div>
      <div class="text-headline-medium">{{ date }}</div>
    </div>
  </DashboardWidget>
</template>

<script setup lang="ts">
import { computed, onBeforeUnmount, ref } from 'vue'

import DashboardWidget from '@/components/DashboardWidget.vue'

const now = ref(new Date())
const timer = setInterval(() => (now.value = new Date()), 1000)
onBeforeUnmount(() => clearInterval(timer))

const time = computed(() => now.value.toLocaleTimeString('de-AT'))
const weekday = computed(() =>
  now.value.toLocaleDateString('de-AT', { weekday: 'long' })
)
const date = computed(() =>
  now.value.toLocaleDateString('de-AT', {
    day: '2-digit',
    month: '2-digit',
    year: 'numeric'
  })
)
</script>

<style lang="scss">
.dashboard2-clock {
  font-variant-numeric: tabular-nums;
}
</style>
