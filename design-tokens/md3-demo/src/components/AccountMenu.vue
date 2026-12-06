<template>
  <!-- user menu: avatar button in the header, menu drops down below it -->
  <q-btn flat round aria-label="Konto" data-account-button>
    <q-avatar
      size="32px"
      color="primary-container"
      text-color="on-primary-container"
      >{{ user.initials }}</q-avatar
    >
    <q-menu
      anchor="bottom right"
      self="top right"
      :offset="[0, 4]"
      class="account-menu"
    >
      <div class="account-menu__user row items-center no-wrap">
        <q-avatar
          size="40px"
          color="primary-container"
          text-color="on-primary-container"
          >{{ user.initials }}</q-avatar
        >
        <div class="col">
          <div class="account-menu__name" data-account-name>
            {{ user.name }}
          </div>
          <div class="account-menu__role">{{ user.role }}</div>
        </div>
      </div>
      <q-separator />
      <q-list class="account-menu__list">
        <q-item v-close-popup clickable @click="notify('Profil')">
          <q-item-section avatar><q-icon name="badge" /></q-item-section>
          <q-item-section>Profil</q-item-section>
        </q-item>
        <q-item v-close-popup clickable to="/einstellungen">
          <q-item-section avatar><q-icon name="settings" /></q-item-section>
          <q-item-section>Einstellungen</q-item-section>
        </q-item>
        <q-separator spaced />
        <q-item v-close-popup clickable @click="notify('Logout')">
          <q-item-section avatar><q-icon name="logout" /></q-item-section>
          <q-item-section>Logout</q-item-section>
        </q-item>
      </q-list>
    </q-menu>
  </q-btn>
</template>

<script setup lang="ts">
import { useQuasar } from 'quasar'

defineProps<{
  user: { name: string; role: string; initials: string }
}>()

const $q = useQuasar()

// the demo has no account backend
function notify(action: string) {
  $q.notify({ message: `${action}: in der Demo nicht verfügbar`, icon: 'info' })
}
</script>

<style lang="scss">
.account-menu {
  min-width: 240px;
}
.account-menu__user {
  padding: 12px 16px;
  gap: 12px;
}
.account-menu__name {
  font-size: var(--md-sys-typescale-title-small-size, 0.875rem);
  font-weight: 500;
}
.account-menu__role {
  font-size: var(--md-sys-typescale-body-small-size, 0.75rem);
  color: var(--md-sys-color-on-surface-variant, inherit);
}
.account-menu__list {
  padding: 4px 0 8px;
}
</style>
