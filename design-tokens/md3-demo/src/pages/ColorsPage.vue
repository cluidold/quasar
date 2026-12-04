<template>
  <q-page class="q-pa-md" :style-fn="minHeightPage">
    <div class="text-headline-medium">{{ current.name }}</div>
    <div class="text-body-medium text-on-surface-variant q-mt-xs">
      {{ current.description }} –
      {{ design === 'md3' ? 'Material 3' : 'Material 2' }},
      {{ $q.dark.isActive ? 'Dunkel' : 'Hell' }}
    </div>

    <div v-for="group in groups" :key="group.title" class="q-mt-lg">
      <div class="text-title-medium q-mb-sm">{{ group.title }}</div>
      <div class="row q-col-gutter-sm">
        <div
          v-for="tile in group.tiles"
          :key="tile.name"
          class="col-6 col-sm-4 col-md-3"
        >
          <div
            class="color-tile"
            :style="{ background: `var(${tile.bg})`, color: `var(${tile.fg})` }"
          >
            <div class="text-weight-medium">{{ tile.name }}</div>
            <div class="text-caption">{{ colors[tile.bg] }}</div>
          </div>
        </div>
      </div>
    </div>

    <div class="text-title-medium q-mt-xl q-mb-sm">Typografie</div>
    <q-list bordered class="rounded-borders">
      <q-item v-for="t in typography" :key="t.cls">
        <q-item-section>
          <div :class="t.cls" class="ellipsis">{{ t.label }}</div>
        </q-item-section>
        <q-item-section side class="text-caption">{{ t.cls }}</q-item-section>
      </q-item>
    </q-list>
  </q-page>
</template>

<script setup>
import { computed, nextTick, ref, watch } from 'vue'
import { useQuasar } from 'quasar'

import { minHeightPage } from '@/composables/useScale'
import { useTheme } from '@/composables/useTheme'

const $q = useQuasar()
const { design, schemes, activeScheme } = useTheme()
const current = computed(() =>
  schemes.value.find(s => s.id === activeScheme.value)
)

// MD3: the M3 color roles; MD2: Quasar's brand colors + the --app-* semantics
const md3Accents = [
  'primary',
  'secondary',
  'tertiary',
  'error',
  'positive',
  'info',
  'warning'
]
const md3Var = role =>
  ['positive', 'info', 'warning'].some(c => role.includes(c))
    ? `--md-custom-color-${role}`
    : `--md-sys-color-${role}`
const md3Groups = [
  {
    title: 'Akzentfarben',
    tiles: md3Accents.flatMap(r => [
      { name: r, bg: md3Var(r), fg: md3Var(`on-${r}`) },
      {
        name: `${r}-container`,
        bg: md3Var(`${r}-container`),
        fg: md3Var(`on-${r}-container`)
      }
    ])
  },
  {
    title: 'Flächen',
    tiles: [
      'surface-container-lowest',
      'surface-container-low',
      'surface-container',
      'surface-container-high',
      'surface-container-highest',
      'surface-dim',
      'surface-bright'
    ]
      .map(r => ({ name: r, bg: md3Var(r), fg: md3Var('on-surface') }))
      .concat([
        {
          name: 'surface-variant',
          bg: md3Var('surface-variant'),
          fg: md3Var('on-surface-variant')
        },
        {
          name: 'inverse-surface',
          bg: md3Var('inverse-surface'),
          fg: md3Var('inverse-on-surface')
        }
      ])
  }
]
const md2Groups = [
  {
    title: 'Markenfarben',
    tiles: [
      'primary',
      'secondary',
      'accent',
      'positive',
      'negative',
      'info',
      'warning'
    ].map(r => ({ name: r, bg: `--q-${r}`, fg: `--app-on-${r}` }))
  },
  {
    title: 'Flächen & Text',
    tiles: [
      { name: 'app-bg', bg: '--app-bg', fg: '--app-text' },
      { name: 'app-surface', bg: '--app-surface', fg: '--app-text' },
      { name: 'app-text', bg: '--app-text', fg: '--app-bg' },
      { name: 'app-text-muted', bg: '--app-text-muted', fg: '--app-bg' },
      { name: 'app-border', bg: '--app-border', fg: '--app-bg' },
      { name: 'app-separator', bg: '--app-separator', fg: '--app-text' },
      { name: 'q-dark', bg: '--q-dark', fg: '--app-on-primary' }
    ]
  }
]
const groups = computed(() => (design.value === 'md3' ? md3Groups : md2Groups))

const md3Type = [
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
const md2Type = [
  'h1',
  'h2',
  'h3',
  'h4',
  'h5',
  'h6',
  'subtitle1',
  'subtitle2',
  'body1',
  'body2',
  'caption',
  'overline'
]
const typography = computed(() =>
  (design.value === 'md3' ? md3Type : md2Type).map(t => ({
    cls: `text-${t}`,
    label: t.replace('-', ' ').replace(/\b\w/g, c => c.toUpperCase())
  }))
)

// the hex values as currently applied (design + scheme + mode)
const colors = ref({})
async function readColors() {
  await nextTick()
  const style = getComputedStyle(document.body)
  colors.value = Object.fromEntries(
    groups.value
      .flatMap(g => g.tiles)
      .map(t => [t.bg, style.getPropertyValue(t.bg).trim()])
  )
}
watch([design, activeScheme, () => $q.dark.isActive], readColors, {
  immediate: true
})
</script>

<style lang="scss" scoped>
.color-tile {
  border-radius: 12px;
  padding: 12px 16px;
  min-height: 72px;
}
</style>
