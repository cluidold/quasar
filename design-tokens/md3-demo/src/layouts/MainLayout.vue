<template>
  <q-layout view="lHh Lpr lFf">
    <q-header>
      <q-toolbar>
        <q-btn
          flat
          round
          icon="menu"
          aria-label="Navigation"
          @click="drawer = !drawer"
        />
        <q-toolbar-title>Quasar · Material 3</q-toolbar-title>
        <q-btn
          flat
          round
          :icon="$q.dark.isActive ? 'light_mode' : 'dark_mode'"
          :aria-label="$q.dark.isActive ? 'Hell' : 'Dunkel'"
          @click="setDarkMode($q.dark.isActive ? 'light' : 'dark')"
        />
        <ThemePicker />
      </q-toolbar>
    </q-header>

    <q-drawer v-model="drawer" show-if-above :width="300">
      <q-list padding>
        <q-item-label header>Quasar MD3 Demo</q-item-label>
        <q-item
          v-for="page in pages"
          :key="page.to"
          clickable
          :to="page.to"
          exact
        >
          <q-item-section avatar>
            <q-icon :name="page.icon" />
          </q-item-section>
          <q-item-section>{{ page.label }}</q-item-section>
        </q-item>
      </q-list>
    </q-drawer>

    <q-page-container>
      <router-view />
    </q-page-container>
  </q-layout>
</template>

<script setup>
import { ref } from 'vue'

import ThemePicker from '@/components/ThemePicker.vue'
import { useTheme } from '@/composables/useTheme.js'

const { setDarkMode } = useTheme()
const drawer = ref(false)

const pages = [
  { to: '/', label: 'Komponenten', icon: 'widgets' },
  { to: '/farben', label: 'Farben & Typografie', icon: 'palette' }
]
</script>
