<template>
  <q-page class="q-pa-md">
    <div class="text-headline-medium">{{ current.name }}</div>
    <div class="text-body-medium text-on-surface-variant q-mt-xs">
      {{ current.description }} – {{ $q.dark.isActive ? 'Dunkel' : 'Hell' }}
    </div>

    <div v-for="group in groups" :key="group.title" class="q-mt-lg">
      <div class="text-title-medium q-mb-sm">{{ group.title }}</div>
      <div class="row q-col-gutter-sm">
        <div
          v-for="role in group.roles"
          :key="role.bg"
          class="col-6 col-sm-4 col-md-3"
        >
          <div class="color-tile" :class="[`bg-${role.bg}`, `text-${role.fg}`]">
            <div class="text-label-large">{{ role.bg }}</div>
            <div class="text-body-small">{{ colors[role.bg] }}</div>
          </div>
        </div>
      </div>
    </div>

    <div class="text-title-medium q-mt-xl q-mb-sm">Typografie</div>
    <q-list bordered class="rounded-borders">
      <q-item v-for="role in typescale" :key="role">
        <q-item-section>
          <div :class="`text-${role}`" class="ellipsis">{{ label(role) }}</div>
        </q-item-section>
        <q-item-section side class="text-body-small">
          text-{{ role }}
        </q-item-section>
      </q-item>
    </q-list>
  </q-page>
</template>

<script setup>
import { computed, nextTick, ref, watch } from 'vue'
import { useQuasar } from 'quasar'

import { useTheme } from '@/composables/useTheme.js'

const $q = useQuasar()
const { schemes, scheme } = useTheme()
const current = computed(() => schemes.find(s => s.id === scheme.value))

const accents = [
  'primary',
  'secondary',
  'tertiary',
  'error',
  'positive',
  'info',
  'warning'
]
const groups = [
  {
    title: 'Akzentfarben',
    roles: accents.flatMap(r => [
      { bg: r, fg: `on-${r}` },
      { bg: `${r}-container`, fg: `on-${r}-container` }
    ])
  },
  {
    title: 'Flächen',
    roles: [
      'surface-container-lowest',
      'surface-container-low',
      'surface-container',
      'surface-container-high',
      'surface-container-highest',
      'surface-dim',
      'surface-bright'
    ]
      .map(bg => ({ bg, fg: 'on-surface' }))
      .concat([
        { bg: 'surface-variant', fg: 'on-surface-variant' },
        { bg: 'inverse-surface', fg: 'inverse-on-surface' }
      ])
  }
]

const typescale = [
  'display-large',
  'display-medium',
  'display-small',
  'headline-large',
  'headline-medium',
  'headline-small',
  'title-large',
  'title-medium',
  'title-small',
  'body-large',
  'body-medium',
  'body-small',
  'label-large',
  'label-medium',
  'label-small'
]
const label = role =>
  role.replace('-', ' ').replace(/\b\w/g, c => c.toUpperCase())

// the hex values as currently applied (scheme + mode)
const colors = ref({})
async function readColors() {
  await nextTick()
  const style = getComputedStyle(document.body)
  const read = role =>
    style.getPropertyValue(`--md-sys-color-${role}`).trim() ||
    style.getPropertyValue(`--md-custom-color-${role}`).trim()
  colors.value = Object.fromEntries(
    groups.flatMap(g => g.roles).map(r => [r.bg, read(r.bg)])
  )
}
watch([scheme, () => $q.dark.isActive], readColors, { immediate: true })
</script>

<style lang="scss" scoped>
.color-tile {
  border-radius: var(--md-sys-shape-corner-medium);
  padding: 12px 16px;
  min-height: 72px;
}
</style>
