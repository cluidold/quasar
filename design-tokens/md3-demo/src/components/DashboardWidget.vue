<template>
  <q-card
    class="dashboard-widget column no-wrap"
    :class="{ 'md3-filled': filled }"
  >
    <div class="dashboard-widget__header row items-center no-wrap">
      <q-icon
        v-if="icon"
        :name="icon"
        size="20px"
        class="dashboard-widget__icon"
      />
      <div class="col text-title-medium ellipsis">{{ title }}</div>
      <!-- extra header buttons of a widget, e.g. reload -->
      <slot name="actions" />
      <q-btn
        flat
        round
        dense
        icon="more_vert"
        :aria-label="`${title}: Aktionen`"
      >
        <q-menu anchor="bottom right" self="top right">
          <q-list style="min-width: 180px">
            <q-item v-close-popup clickable>
              <q-item-section avatar><q-icon name="refresh" /></q-item-section>
              <q-item-section>Aktualisieren</q-item-section>
            </q-item>
            <q-item v-close-popup clickable>
              <q-item-section avatar
                ><q-icon name="open_in_full"
              /></q-item-section>
              <q-item-section>Details</q-item-section>
            </q-item>
            <q-item v-close-popup clickable>
              <q-item-section avatar
                ><q-icon name="visibility_off"
              /></q-item-section>
              <q-item-section>Ausblenden</q-item-section>
            </q-item>
          </q-list>
        </q-menu>
      </q-btn>
    </div>
    <div class="dashboard-widget__body col">
      <slot />
    </div>
  </q-card>
</template>

<script setup lang="ts">
defineProps<{
  title: string
  icon?: string
  filled?: boolean
  // layout editing: the whole card is the drag handle
  editing?: boolean
}>()
</script>

<style lang="scss">
.dashboard-widget {
  height: 100%;
}
.dashboard-widget--editing {
  cursor: move;
  outline: 2px dashed var(--md-sys-color-outline, var(--q-primary));
  outline-offset: -2px;
}
.dashboard-widget__grip {
  margin-left: -6px;
  opacity: 0.7;
}
.dashboard-widget__header {
  padding: 12px 8px 4px 16px;
  gap: 8px;
}
.dashboard-widget__icon {
  color: var(--q-primary);
}
.dashboard-widget__body {
  // anchor for q-inner-loading inside a widget
  position: relative;
  padding: 8px 16px 16px;
  min-height: 0;
  overflow: auto;
}
</style>
