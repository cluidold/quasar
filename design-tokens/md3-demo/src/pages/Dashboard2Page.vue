<template>
  <q-page class="dashboard2 q-pa-md" :style-fn="minHeightPage">
    <div class="row items-end q-mb-sm q-gutter-sm">
      <div class="col">
        <div class="text-headline-small">
          {{ selectedCompany?.displayName ?? 'Dashboard' }}
        </div>
        <div class="text-body-medium text-on-surface-variant">
          Alle Widgets zeigen die Daten des gewählten Unternehmens ·
          {{ custom ? 'eigenes Layout' : 'Standardlayout' }}
        </div>
      </div>
      <template v-if="editing">
        <q-btn
          flat
          color="primary"
          icon="restart_alt"
          label="Zurücksetzen"
          :disable="!custom"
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
          :disable="!selectedCompany"
          @click="editing = true"
        />
        <q-btn
          class="md3-tonal"
          icon="refresh"
          label="Aktualisieren"
          :loading="companiesLoading || dataLoading"
          @click="reload"
        />
      </template>
    </div>
    <q-banner
      v-if="editing"
      dense
      class="bg-secondary-container text-on-secondary-container q-mb-sm"
    >
      <template #avatar><q-icon name="open_with" /></template>
      Widgets ziehen zum Verschieben, an der Ecke unten rechts ziehen zum Ändern
      der Größe. Das Layout wird automatisch für
      <b>{{ selectedCompany?.displayName }}</b> gespeichert, jedes Unternehmen
      hat sein eigenes.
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
      :class="{ 'dashboard2--editing': editing }"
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
        drag-ignore-from=".q-btn, .q-field, .vgl-item__resizer"
      >
        <!-- each widget gets its data from useDashboardData(), no props -->
        <component :is="WIDGETS[item.i]?.component" />
      </GridItem>
    </GridLayout>
    <div v-else class="dashboard2__stack">
      <component
        :is="WIDGETS[item.i]?.component"
        v-for="item in stacked"
        :key="item.i"
      />
    </div>
  </q-page>
</template>

<script setup lang="ts">
import { computed, ref } from 'vue'
import { useQuasar } from 'quasar'
import { GridItem, GridLayout } from 'grid-layout-plus'

import {
  DEFAULT_LAYOUT,
  layoutKey,
  WIDGETS
} from '@/components/dashboard2/widgets'
import { provideDashboardData } from '@/composables/useDashboardData'
import { useSwitchableDashboardLayout } from '@/composables/useDashboardLayout'
import { minHeightPage, useScale } from '@/composables/useScale'

const $q = useQuasar()
// mouse deltas are screen px, the grid works in (zoomed) CSS px
const { pageScale } = useScale()
// loads the companies, then the data of the selected company, and hands it
// to every widget below this page (useDashboardData)
const { selectedCompany, companiesLoading, dataLoading, reload } =
  provideDashboardData()

// the layout follows the company: each one has its own (or the default)
const { layout, reset, custom } = useSwitchableDashboardLayout(
  () => (selectedCompany.value ? layoutKey(selectedCompany.value.id) : null),
  DEFAULT_LAYOUT
)

const editing = ref(false)
// dragging needs room: the free grid from md up, below that a stacked list
const canEdit = computed(() => $q.screen.gt.sm)
const stacked = computed(() =>
  [...layout.value].sort((a, b) => a.y - b.y || a.x - b.x)
)
</script>

<style lang="scss">
// grid-layout-plus look in M3 terms (same as DashboardPage, own class so it
// also works when this page is opened first)
.dashboard2 .vgl-layout {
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
.dashboard2 .vgl-item--placeholder {
  border-radius: var(--md-sys-shape-corner-medium, 4px);
}
.dashboard2 .vgl-item__resizer {
  right: 6px;
  bottom: 6px;
  z-index: 1;
}
.dashboard2--editing .dashboard-widget {
  cursor: move;
  outline: 2px dashed var(--md-sys-color-outline, var(--q-primary));
  outline-offset: -2px;
}
.dashboard2 .vgl-item--dragging .dashboard-widget {
  box-shadow: var(--md-sys-elevation-level3, 0 6px 16px rgba(0, 0, 0, 0.3));
}

.dashboard2__stack {
  display: grid;
  grid-template-columns: minmax(0, 1fr);
  gap: 12px;
  > .dashboard-widget {
    min-height: 280px;
  }
}
</style>
