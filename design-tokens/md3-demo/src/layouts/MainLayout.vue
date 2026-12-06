<template>
  <q-layout view="hHh Lpr lFf">
    <q-header>
      <q-toolbar>
        <q-btn
          flat
          round
          icon="menu"
          :aria-label="
            $q.screen.lt.md
              ? 'Navigation öffnen'
              : rail
                ? 'Navigation ausklappen'
                : 'Navigation einklappen'
          "
          :aria-expanded="$q.screen.lt.md ? drawer : !rail"
          @click="toggleNavigation"
        />
        <q-icon
          name="storefront"
          size="28px"
          class="text-primary q-mx-sm gt-xs"
        />
        <q-toolbar-title>
          <span class="app-title__brand gt-xs">Cockpit</span>
          <span v-if="title" class="app-title__page">{{ title }}</span>
        </q-toolbar-title>
        <q-btn flat round icon="notifications" aria-label="Benachrichtigungen">
          <q-badge floating color="negative" rounded>6</q-badge>
        </q-btn>
        <q-btn
          flat
          round
          :icon="$q.dark.isActive ? 'light_mode' : 'dark_mode'"
          :aria-label="$q.dark.isActive ? 'Hell' : 'Dunkel'"
          @click="setDarkMode($q.dark.isActive ? 'light' : 'dark')"
        />
        <ThemePicker />
        <q-btn
          flat
          round
          aria-label="Konto"
          :aria-expanded="account"
          data-account-button
          @click="account = !account"
        >
          <q-avatar
            size="32px"
            color="primary-container"
            text-color="on-primary-container"
            >MK</q-avatar
          >
        </q-btn>
      </q-toolbar>
    </q-header>

    <q-drawer
      v-model="drawer"
      show-if-above
      :mini="isRail"
      :mini-width="80"
      :width="300"
      :breakpoint="1023"
    >
      <AppNavigation
        :rail="isRail"
        :open-group="openGroup"
        @expand="expandTo"
      />
    </q-drawer>

    <!-- account: always an overlay (modal drawer) -->
    <q-drawer
      v-model="account"
      side="right"
      overlay
      behavior="mobile"
      :width="300"
      class="account-drawer-panel"
    >
      <AccountDrawer :user="user" @close="account = false" />
    </q-drawer>

    <q-page-container>
      <router-view />
    </q-page-container>

    <q-footer class="app-footer">
      <div class="row items-center q-px-md text-body-small">
        <span class="col">© 2026 Demo GmbH</span>
        <span class="col text-center">Filiale: alle</span>
        <span class="col text-right">v4.0.1</span>
      </div>
    </q-footer>
  </q-layout>
</template>

<script setup lang="ts">
import { computed, ref } from 'vue'
import { useQuasar } from 'quasar'
import { useRoute } from 'vue-router'

import AccountDrawer from '@/components/AccountDrawer.vue'
import AppNavigation from '@/components/AppNavigation.vue'
import ThemePicker from '@/components/ThemePicker.vue'
import { useTheme } from '@/composables/useTheme'
import { useStoredNumber } from '@/composables/useStoredRef'

const $q = useQuasar()
const route = useRoute()
const { setDarkMode } = useTheme()

const title = computed(() => {
  const value = route.meta.title
  return typeof value === 'string' ? value : ''
})

// desktop: rail (collapsed) or drawer; the choice is remembered
// mobile: overlay drawer, opened by the menu button
const drawer = ref(false)
const railStored = useStoredNumber('rail', 1)
const rail = computed(() => railStored.value === 1)
const isRail = computed(() => rail.value && !$q.screen.lt.md)
const openGroup = ref<string | null>(null)

// account drawer (right), opened by the avatar
const account = ref(false)
const user = { name: 'Sysadmin', role: 'Administrator · alle Filialen' }

function toggleNavigation() {
  if ($q.screen.lt.md) {
    drawer.value = !drawer.value
  } else {
    railStored.value = rail.value ? 0 : 1
  }
}
function expandTo(group: string) {
  openGroup.value = group
  railStored.value = 0
}
</script>

<style lang="scss">
.app-title__brand {
  font-weight: 500;
}
.app-title__page::before {
  content: '·';
  margin: 0 12px;
  opacity: 0.6;
}
@media (max-width: 599.98px) {
  .app-title__page::before {
    display: none;
  }
}
.app-footer {
  min-height: 32px;
  display: flex;
  align-items: center;

  > .row {
    width: 100%;
  }
}
</style>
