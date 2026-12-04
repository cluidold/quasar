<template>
  <q-page class="dashboard q-pa-md" :style-fn="minHeightPage">
    <div class="dashboard__head row items-end q-mb-sm q-gutter-sm">
      <div class="col">
        <div class="text-headline-small">Guten Morgen</div>
        <div class="text-body-medium text-on-surface-variant">
          Überblick über {{ stores }} Filialen und {{ clients.length }} Kassen
        </div>
      </div>
      <template v-if="editing">
        <q-btn
          flat
          color="primary"
          icon="restart_alt"
          label="Zurücksetzen"
          @click="reset"
        />
        <q-btn
          color="primary"
          icon="check"
          label="Fertig"
          @click="editing = false"
        />
      </template>
      <template v-else>
        <q-btn
          v-if="canEdit"
          outline
          color="primary"
          icon="dashboard_customize"
          label="Layout bearbeiten"
          @click="editing = true"
        />
        <q-btn class="md3-tonal" icon="refresh" label="Aktualisieren" />
      </template>
    </div>
    <q-banner
      v-if="editing"
      dense
      class="dashboard__hint bg-secondary-container text-on-secondary-container q-mb-sm"
    >
      <template #avatar><q-icon name="open_with" /></template>
      Widgets ziehen zum Verschieben, an der Ecke unten rechts ziehen zum Ändern
      der Größe. Das Layout wird automatisch gespeichert.
    </q-banner>

    <!-- desktop: free grid (12 columns); narrow screens: stacked in layout order -->
    <GridLayout
      v-if="canEdit"
      v-model:layout="layout"
      :col-num="12"
      :row-height="32"
      :margin="[16, 16]"
      :is-draggable="editing"
      :is-resizable="editing"
      vertical-compact
      use-css-transforms
      :transform-scale="pageScale"
      class="dashboard__grid"
      :class="{ 'dashboard__grid--editing': editing }"
    >
      <GridItem
        v-for="item in layout"
        :key="item.i"
        :i="item.i"
        :x="item.x"
        :y="item.y"
        :w="item.w"
        :h="item.h"
        :min-w="item.minW"
        :min-h="item.minH"
        drag-ignore-from=".q-btn, .vgl-item__resizer"
        :data-widget="item.i"
      >
        <DashboardWidgetContent :id="item.i" :editing="editing" />
      </GridItem>
    </GridLayout>
    <div v-else class="dashboard__stack">
      <div
        v-for="item in stacked"
        :key="item.i"
        :class="
          item.i.startsWith('kpi')
            ? 'dashboard__stack-kpi'
            : 'dashboard__stack-widget'
        "
      >
        <DashboardWidgetContent :id="item.i" :editing="editing" />
      </div>
    </div>
  </q-page>
</template>

<script setup lang="ts">
import { computed, ref } from 'vue'
import { useQuasar } from 'quasar'
import { GridItem, GridLayout } from 'grid-layout-plus'

import DashboardWidgetContent from '@/components/DashboardWidgetContent.vue'
import { useDashboardLayout } from '@/composables/useDashboardLayout'
import { minHeightPage, useScale } from '@/composables/useScale'
import { clients } from '@/data/demo'

const $q = useQuasar()
// mouse deltas are screen px, the grid works in (zoomed) CSS px
const { pageScale } = useScale()
const { layout, reset } = useDashboardLayout()

const editing = ref(false)
// dragging needs room: the free grid from md up, below that a stacked list
const canEdit = computed(() => $q.screen.gt.sm)
const stacked = computed(() =>
  [...layout.value].sort((a, b) => a.y - b.y || a.x - b.x)
)

const stores = new Set(clients.map(c => c.store)).size
</script>

<style lang="scss">
// grid-layout-plus look in M3 terms (its own CSS is injected later, so the
// overrides need the extra .dashboard)
.dashboard .vgl-layout {
  --vgl-placeholder-bg: var(
    --md-sys-color-secondary-container,
    var(--q-primary)
  );
  --vgl-placeholder-opacity: 70%;
  --vgl-resizer-size: 20px;
  --vgl-resizer-border-color: var(--md-sys-color-outline, var(--q-primary));
  --vgl-resizer-border-width: 3px;
  // the grid adds its 16px gap around the outside too; the page already has
  // its padding, so take it back (top keeps 8px below the heading)
  margin: -8px -16px -16px;
}
.dashboard .vgl-item--placeholder {
  border-radius: var(--md-sys-shape-corner-medium, 4px);
}
.dashboard .vgl-item__resizer {
  right: 6px;
  bottom: 6px;
  z-index: 1;
}
.dashboard .vgl-item--dragging .dashboard-widget {
  box-shadow: var(--md-sys-elevation-level3, 0 6px 16px rgba(0, 0, 0, 0.3));
}

.dashboard__stack {
  display: grid;
  grid-template-columns: repeat(2, minmax(0, 1fr));
  gap: 12px;
}
.dashboard__stack-widget {
  grid-column: 1 / -1;
  min-height: 280px;
}
@media (max-width: 599.98px) {
  .dashboard__stack-kpi {
    grid-column: 1 / -1;
  }
}
</style>
