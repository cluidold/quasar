<template>
  <!-- collapsed: M3 navigation rail (icon in a pill, label below) -->
  <nav v-if="rail" class="app-rail" aria-label="Navigation">
    <component
      :is="isGroup(entry) ? 'button' : 'router-link'"
      v-for="entry in navigation"
      :key="entry.label"
      v-bind="isGroup(entry) ? { type: 'button' } : { to: entry.to }"
      class="app-rail__item q-focusable"
      :class="{ 'app-rail__item--active': isActive(entry) }"
      :aria-current="isActive(entry) ? 'page' : undefined"
      @click="isGroup(entry) && emit('expand', entry.label)"
    >
      <span class="app-rail__indicator">
        <q-icon :name="entry.icon" size="24px" />
      </span>
      <span class="app-rail__label">{{
        isGroup(entry) ? (entry.railLabel ?? entry.label) : entry.label
      }}</span>
      <q-tooltip anchor="center right" self="center left">{{
        entry.label
      }}</q-tooltip>
    </component>
  </nav>

  <!-- expanded: M3 navigation drawer with groups -->
  <q-list v-else padding class="app-drawer-list">
    <template v-for="entry in navigation" :key="entry.label">
      <q-expansion-item
        v-if="isGroup(entry)"
        :model-value="open[entry.label] === true"
        @update:model-value="(v: boolean) => (open[entry.label] = v)"
        :icon="entry.icon"
        :label="entry.label"
        :header-class="{ 'app-drawer-list__group--active': isActive(entry) }"
        class="app-drawer-list__group"
      >
        <q-item
          v-for="child in entry.children"
          :key="child.to"
          clickable
          :to="child.to"
          exact
          :active="isActive(child)"
          class="app-drawer-list__child"
        >
          <q-item-section avatar><q-icon :name="child.icon" /></q-item-section>
          <q-item-section>
            <q-item-label>{{ child.label }}</q-item-label>
            <q-item-label v-if="child.caption" caption>{{
              child.caption
            }}</q-item-label>
          </q-item-section>
        </q-item>
      </q-expansion-item>
      <q-item v-else clickable :to="entry.to" exact :active="isActive(entry)">
        <q-item-section avatar><q-icon :name="entry.icon" /></q-item-section>
        <q-item-section>
          <q-item-label>{{ entry.label }}</q-item-label>
          <q-item-label v-if="entry.caption" caption>{{
            entry.caption
          }}</q-item-label>
        </q-item-section>
      </q-item>
    </template>
  </q-list>
</template>

<script setup lang="ts">
import { reactive, watch } from 'vue'
import { useRoute } from 'vue-router'

import { isGroup, isLinkActive, navigation } from '@/data/navigation'
import type { NavEntry } from '@/data/navigation'

const props = defineProps<{
  rail: boolean
  // group to open when the rail asked for the drawer to expand
  openGroup?: string | null
}>()
const emit = defineEmits<{ expand: [group: string] }>()

const route = useRoute()

const isActive = (entry: NavEntry) =>
  isGroup(entry)
    ? entry.children.some(c => isLinkActive(c, route.path))
    : isLinkActive(entry, route.path)

// groups start open when they contain the current page
const open = reactive<Record<string, boolean>>(
  Object.fromEntries(
    navigation.filter(isGroup).map(g => [g.label, isActive(g)])
  )
)
watch(
  () => props.openGroup,
  group => {
    if (group) open[group] = true
  },
  { immediate: true }
)
</script>

<style lang="scss">
.app-rail {
  display: flex;
  flex-direction: column;
  align-items: center;
  gap: 12px;
  padding: 12px 0;
}
.app-rail__item {
  display: flex;
  flex-direction: column;
  align-items: center;
  gap: 4px;
  width: 100%;
  padding: 0;
  border: 0;
  background: none;
  color: var(--md-sys-color-on-surface-variant, inherit);
  font: inherit;
  text-decoration: none;
  cursor: pointer;
}
.app-rail__indicator {
  display: flex;
  align-items: center;
  justify-content: center;
  width: 56px;
  height: 32px;
  border-radius: 16px;
  position: relative;
  overflow: hidden;
}
// state layer
.app-rail__indicator::before {
  content: '';
  position: absolute;
  inset: 0;
  background: currentColor;
  opacity: 0;
  transition: opacity 0.15s;
}
.app-rail__item:hover .app-rail__indicator::before {
  opacity: 0.08;
}
.app-rail__item:focus-visible {
  outline: none;
}
.app-rail__item:focus-visible .app-rail__indicator {
  outline: 3px solid var(--md-sys-color-secondary, var(--q-primary));
  outline-offset: 2px;
}
.app-rail__label {
  font-size: 12px;
  line-height: 16px;
  font-weight: 500;
  letter-spacing: 0.5px;
  max-width: 72px;
  text-align: center;
  overflow: hidden;
  text-overflow: ellipsis;
  white-space: nowrap;
}
.app-rail__item--active {
  color: var(--md-sys-color-on-surface, inherit);
}
.app-rail__item--active .app-rail__indicator {
  background: var(
    --md-sys-color-secondary-container,
    color-mix(in srgb, var(--q-primary) 18%, transparent)
  );
  color: var(--md-sys-color-on-secondary-container, var(--q-primary));
}
.app-rail__item--active .app-rail__label {
  font-weight: 700;
}

.app-drawer-list__group--active {
  color: var(--md-sys-color-on-surface, var(--q-primary));
  font-weight: 600;
}
.app-drawer-list__child.q-item {
  padding-left: 32px;
}
</style>
