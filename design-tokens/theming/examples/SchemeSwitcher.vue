<template>
  <div class="row items-center q-gutter-sm">
    <q-btn-toggle
      :model-value="scheme"
      :options="schemes.map(s => ({ label: s.label, value: s.id }))"
      unelevated
      toggle-color="primary"
      @update:model-value="setScheme"
    />
    <q-btn
      flat
      round
      :icon="$q.dark.isActive ? 'light_mode' : 'dark_mode'"
      :aria-label="$q.dark.isActive ? 'Hellen Modus aktivieren' : 'Dunklen Modus aktivieren'"
      @click="toggleDark"
    />
  </div>
</template>

<script setup>
import { useColorScheme } from './useColorScheme.js'

const { scheme, schemes, setScheme, toggleDark } = useColorScheme()
</script>
