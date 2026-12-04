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
}>()
</script>

<style lang="scss">
.dashboard-widget__header {
  padding: 12px 8px 4px 16px;
  gap: 8px;
}
.dashboard-widget__icon {
  color: var(--q-primary);
}
.dashboard-widget__body {
  padding: 8px 16px 16px;
}
</style>
