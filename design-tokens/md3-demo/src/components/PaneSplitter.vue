<template>
  <!-- QSplitter with an M3 drag handle; the position is remembered -->
  <q-splitter
    v-model="position"
    :limits="limits"
    class="pane-splitter col"
    before-class="pane-splitter__panel"
    after-class="pane-splitter__panel"
    separator-class="pane-splitter__separator"
  >
    <template #before>
      <slot name="before" />
    </template>
    <template #separator>
      <div class="pane-splitter__handle" aria-hidden="true" />
    </template>
    <template #after>
      <slot name="after" />
    </template>
  </q-splitter>
</template>

<script setup lang="ts">
import { useStoredNumber } from '@/composables/useStoredRef'

const props = withDefaults(
  defineProps<{
    // localStorage key for the position
    storageKey: string
    // initial width of the first panel in %
    initial?: number
    limits?: [number, number]
  }>(),
  { initial: 50, limits: () => [15, 85] }
)

const position = useStoredNumber(`split:${props.storageKey}`, props.initial)
</script>

<style lang="scss">
.pane-splitter {
  min-height: 0;
}
.pane-splitter__panel {
  overflow: hidden !important;
  display: flex;
}
.pane-splitter__panel > * {
  flex: 1 1 auto;
  min-width: 0;
}
// wide, invisible grab area with a pill-shaped handle in the middle
.pane-splitter__separator.q-splitter__separator {
  background: transparent !important;
  width: 16px !important;
  position: relative;
}
.pane-splitter__handle {
  width: 4px;
  height: 48px;
  border-radius: 2px;
  background: var(--md-sys-color-outline, rgba(127, 127, 127, 0.6));
  transition:
    height 0.2s,
    background-color 0.2s;
}
.pane-splitter__separator:hover .pane-splitter__handle,
.q-splitter--active .pane-splitter__handle {
  height: 64px;
  background: var(--md-sys-color-on-surface, var(--q-primary));
}
</style>
