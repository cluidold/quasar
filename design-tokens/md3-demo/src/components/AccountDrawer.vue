<template>
  <!-- account drawer on the right: header with backdrop image, avatar and
       user name, then the account menu -->
  <div class="account-drawer column no-wrap fit">
    <div class="account-drawer__header column items-center justify-end">
      <svg
        class="account-drawer__backdrop"
        viewBox="0 0 300 180"
        preserveAspectRatio="xMidYMid slice"
        aria-hidden="true"
      >
        <rect width="300" height="180" class="bd-base" />
        <polygon points="0,0 150,0 0,150" class="bd-a" />
        <polygon points="90,0 230,0 40,180 0,180 0,90" class="bd-b" />
        <polygon points="200,0 300,0 300,40 160,180 60,180" class="bd-c" />
        <polygon points="300,60 300,180 180,180" class="bd-d" />
        <polygon points="240,0 300,0 300,25 265,0" class="bd-e" />
        <polygon points="0,120 60,180 0,180" class="bd-e" />
      </svg>
      <q-avatar
        size="88px"
        class="account-drawer__avatar"
        icon="person"
        font-size="64px"
      />
      <div class="account-drawer__name" data-account-name>{{ user.name }}</div>
      <div class="account-drawer__role">{{ user.role }}</div>
    </div>

    <q-list class="account-drawer__menu col scroll">
      <q-item v-ripple clickable @click="notify('Profil')">
        <q-item-section avatar><q-icon name="badge" /></q-item-section>
        <q-item-section>Profil</q-item-section>
      </q-item>
      <q-item v-ripple clickable to="/einstellungen" @click="emit('close')">
        <q-item-section avatar><q-icon name="settings" /></q-item-section>
        <q-item-section>Einstellungen</q-item-section>
      </q-item>
      <q-separator spaced />
      <q-item v-ripple clickable @click="notify('Logout')">
        <q-item-section avatar><q-icon name="logout" /></q-item-section>
        <q-item-section>Logout</q-item-section>
      </q-item>
    </q-list>
  </div>
</template>

<script setup lang="ts">
import { useQuasar } from 'quasar'

defineProps<{
  user: { name: string; role: string }
}>()
const emit = defineEmits<{ close: [] }>()

const $q = useQuasar()

// the demo has no account backend
function notify(action: string) {
  emit('close')
  $q.notify({ message: `${action}: in der Demo nicht verfügbar`, icon: 'info' })
}
</script>

<style lang="scss">
// M3 modal navigation drawer: large corner radius on the inner edge
// (QDrawer puts `class` on its content, so target the right drawer itself)
.q-drawer--right:has(> .account-drawer-panel) {
  border-radius: 16px 0 0 16px;
  overflow: hidden;
}
.account-drawer__header {
  position: relative;
  overflow: hidden;
  min-height: 180px;
  padding: 24px 16px 16px;
  gap: 4px;
  // line between image and menu, like the active indicator color
  border-bottom: 2px solid var(--md-sys-color-primary, var(--q-primary));
  color: var(--md-sys-color-on-primary-container, #fff);

  > :not(svg) {
    position: relative;
  }
}
.account-drawer__backdrop {
  position: absolute;
  inset: 0;
  width: 100%;
  height: 100%;

  // tones of the scheme: shapes in on-primary-container over the container
  .bd-base {
    fill: var(--md-sys-color-primary-container, var(--q-primary));
  }
  .bd-a,
  .bd-b,
  .bd-c,
  .bd-d,
  .bd-e {
    fill: var(--md-sys-color-on-primary-container, #fff);
  }
  .bd-a {
    opacity: 0.1;
  }
  .bd-b {
    opacity: 0.16;
  }
  .bd-c {
    opacity: 0.06;
  }
  .bd-d {
    opacity: 0.2;
  }
  .bd-e {
    opacity: 0.28;
  }
}
.account-drawer__avatar {
  background: var(--md-sys-color-surface, #fff);
  color: var(--md-sys-color-on-surface-variant, #757575);
  box-shadow: var(--md-sys-elevation-level1, 0 1px 3px rgb(0 0 0 / 30%));
  margin-bottom: 8px;
}
.account-drawer__name {
  font-size: var(--md-sys-typescale-title-large-size, 1.375rem);
  line-height: var(--md-sys-typescale-title-large-line-height, 1.75rem);
  font-weight: 500;
}
.account-drawer__role {
  font-size: var(--md-sys-typescale-body-medium-size, 0.875rem);
  opacity: 0.8;
}
.account-drawer__menu {
  padding: 8px 0;
}
</style>
