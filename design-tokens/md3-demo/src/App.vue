<template>
  <!-- remounted when a dense setting changes (see useDensity.ts) -->
  <router-view :key="densityVersion" />
</template>

<script setup lang="ts">
import { densityVersion } from '@/composables/useDensity'
</script>
