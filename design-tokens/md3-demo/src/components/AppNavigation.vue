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
      <span class="app-rail__label">{{ entry.railLabel ?? entry.label }}</span>
      <q-tooltip anchor="center right" self="center left">{{
        entry.label
      }}</q-tooltip>
    </component>
  </nav>

  <!-- expanded, "Untermenüs" (Einstellungen → Allgemein): groups as
       expansion items with their children inside -->
  <q-list
    v-else-if="navigationStyle === 'submenus'"
    ref="list"
    padding
    class="app-drawer-list"
  >
    <template v-for="entry in navigation" :key="entry.label">
      <q-expansion-item
        v-if="isGroup(entry)"
        :model-value="open[entry.label] === true"
        @update:model-value="(v: boolean) => (open[entry.label] = v)"
        :icon="entry.icon"
        :label="entry.label"
        :header-class="{ 'app-drawer-list__group--active': isActive(entry) }"
        class="app-drawer-list__group"
        :data-group="entry.label"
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

  <!-- expanded, "Abschnitte" (default): M3 navigation drawer; a group is a
       section with a label and its children as regular entries below it -->
  <q-list v-else ref="list" padding class="app-drawer-list">
    <template v-for="(entry, index) in navigation" :key="entry.label">
      <section
        v-if="isGroup(entry)"
        class="app-drawer-list__section"
        :class="{ 'app-drawer-list__section--first': index === 0 }"
        :data-group="entry.label"
        :aria-labelledby="sectionId(entry.label)"
      >
        <q-item-label
          :id="sectionId(entry.label)"
          header
          class="app-drawer-list__label"
          >{{ entry.label }}</q-item-label
        >
        <q-item
          v-for="child in entry.children"
          :key="child.to"
          clickable
          :to="child.to"
          exact
          :active="isActive(child)"
        >
          <q-item-section avatar><q-icon :name="child.icon" /></q-item-section>
          <q-item-section>
            <q-item-label>{{ child.label }}</q-item-label>
            <q-item-label v-if="child.caption" caption>{{
              child.caption
            }}</q-item-label>
          </q-item-section>
        </q-item>
      </section>
      <!-- a top-level entry after a group starts a new section (divider),
           otherwise it would read as part of that group -->
      <q-item
        v-else
        clickable
        :to="entry.to"
        exact
        :active="isActive(entry)"
        :class="{ 'app-drawer-list__after-group': afterGroup(index) }"
      >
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
import { computed, nextTick, reactive, useTemplateRef, watch } from 'vue'
import type { ComponentPublicInstance } from 'vue'
import { useRoute } from 'vue-router'

import { useGeneralSettings } from '@/composables/useGeneralSettings'
import { isGroup, isLinkActive, navigation } from '@/data/navigation'
import type { NavEntry } from '@/data/navigation'

const props = defineProps<{
  rail: boolean
  // group the rail asked for: the drawer opens it (submenus) and scrolls it
  // into view
  openGroup?: string | null
}>()
const emit = defineEmits<{ expand: [group: string] }>()

const route = useRoute()

const isActive = (entry: NavEntry) =>
  isGroup(entry)
    ? entry.children.some(c => isLinkActive(c, route.path))
    : isLinkActive(entry, route.path)

const afterGroup = (index: number) => {
  const previous = navigation[index - 1]
  return previous !== undefined && isGroup(previous)
}

const sectionId = (label: string) =>
  `nav-group-${label.toLowerCase().replace(/[^a-z0-9]+/g, '-')}`

// Einstellungen → Allgemein → Navigation: sections (new) or submenus (old)
const { settings } = useGeneralSettings()
const navigationStyle = computed(() => settings.navigationStyle)

// submenus: groups start open when they contain the current page
const open = reactive<Record<string, boolean>>(
  Object.fromEntries(
    navigation.filter(isGroup).map(g => [g.label, isActive(g)])
  )
)

// rail → drawer: show the group that was clicked in the rail
const list = useTemplateRef<ComponentPublicInstance>('list')
watch(
  () => [props.rail, props.openGroup] as const,
  async ([rail, group]) => {
    if (group) open[group] = true
    if (rail || !group) return
    await nextTick()
    const el: unknown = list.value?.$el
    if (!(el instanceof HTMLElement)) return
    const section = [...el.querySelectorAll<HTMLElement>('[data-group]')].find(
      s => s.dataset.group === group
    )
    section?.scrollIntoView({ block: 'nearest' })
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

// section label (M3 drawer headline): small caps-like label above the
// group's entries; a divider line separates the sections
.app-drawer-list__section {
  margin-top: 8px;
  padding-top: 8px;
  border-top: 1px solid
    var(--md-sys-color-outline-variant, rgba(128, 128, 128, 0.2));
}
.q-drawer .app-drawer-list > .q-item.app-drawer-list__after-group {
  margin-top: 17px;
  &::before {
    content: '';
    position: absolute;
    top: -9px;
    left: -12px;
    right: -12px;
    border-top: 1px solid
      var(--md-sys-color-outline-variant, rgba(128, 128, 128, 0.2));
  }
}
.app-drawer-list__section--first {
  margin-top: 0;
  padding-top: 0;
  border-top: 0;
}
.app-drawer-list__label.q-item__label--header {
  padding: 12px 16px 8px 28px;
  font-size: 11px;
  line-height: 16px;
  font-weight: 500;
  letter-spacing: 0.8px;
  text-transform: uppercase;
  color: var(--md-sys-color-on-surface-variant, inherit);
}
// the children are entries of the list like the top-level ones
.q-drawer .app-drawer-list__section > .q-item {
  border-radius: var(--md-sys-shape-corner-full, 28px);
  margin: 0 12px;
  padding-left: 16px;
}
</style>
