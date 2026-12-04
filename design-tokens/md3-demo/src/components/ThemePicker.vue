<template>
  <q-btn flat round icon="palette" aria-label="Farbschema wählen">
    <q-tooltip>Farbschema &amp; Modus</q-tooltip>
    <q-menu anchor="bottom right" self="top right" class="theme-picker">
      <q-list style="min-width: 300px">
        <q-item-label header>Design</q-item-label>
        <div class="q-px-md q-pb-sm">
          <q-btn-toggle
            :model-value="design"
            outline
            no-caps
            spread
            toggle-color="secondary-container"
            toggle-text-color="on-secondary-container"
            :options="designs"
            data-design-toggle
            @update:model-value="setDesign"
          />
        </div>

        <q-separator class="q-my-sm" />
        <q-item-label header>Farbschema</q-item-label>
        <q-item
          v-for="s in schemes"
          :key="s.id"
          v-close-popup
          clickable
          :active="activeScheme === s.id"
          :aria-current="activeScheme === s.id ? 'true' : undefined"
          :data-scheme-option="s.id"
          @click="setScheme(s.id)"
        >
          <q-item-section side>
            <div class="theme-picker__swatches" aria-hidden="true">
              <span
                v-for="color in s.swatches"
                :key="color"
                :style="{ background: color }"
              />
            </div>
          </q-item-section>
          <q-item-section>
            <q-item-label>{{ s.name }}</q-item-label>
          </q-item-section>
          <q-item-section v-if="activeScheme === s.id" side>
            <q-icon name="check" />
          </q-item-section>
        </q-item>

        <q-separator class="q-my-sm" />
        <q-item-label header>Modus</q-item-label>
        <div class="q-px-md q-pb-md">
          <q-btn-toggle
            :model-value="darkMode"
            outline
            no-caps
            spread
            toggle-color="secondary-container"
            toggle-text-color="on-secondary-container"
            :options="modes"
            @update:model-value="setDarkMode"
          />
        </div>
      </q-list>
    </q-menu>
  </q-btn>
</template>

<script setup>
import { useTheme } from '@/composables/useTheme.js'

const {
  designs,
  design,
  setDesign,
  schemes,
  activeScheme,
  setScheme,
  darkMode,
  setDarkMode
} = useTheme()

const modes = [
  { value: 'light', label: 'Hell', icon: 'light_mode' },
  { value: 'dark', label: 'Dunkel', icon: 'dark_mode' },
  { value: 'auto', label: 'System', icon: 'brightness_auto' }
]
</script>

<style lang="scss">
.theme-picker__swatches {
  display: grid;
  grid-template-columns: 14px 14px;
  gap: 2px;

  span {
    width: 14px;
    height: 14px;
    border-radius: 50%;
  }
}
</style>
