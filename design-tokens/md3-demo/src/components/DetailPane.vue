<template>
  <!-- one column of a detail page: fixed header and toolbar, the body
       scrolls when its content is taller than the column -->
  <q-card flat bordered class="detail-pane column no-wrap">
    <div
      v-if="title || $slots.actions"
      class="detail-pane__header row items-center no-wrap"
    >
      <div class="col text-title-medium ellipsis">{{ title }}</div>
      <slot name="actions" />
    </div>
    <div v-if="$slots.toolbar" class="detail-pane__toolbar">
      <slot name="toolbar" />
    </div>
    <div class="detail-pane__body col scroll" :class="bodyClass">
      <slot />
    </div>
    <div v-if="$slots.footer" class="detail-pane__footer">
      <slot name="footer" />
    </div>
  </q-card>
</template>

<script setup lang="ts">
defineProps<{
  title?: string
  bodyClass?: string
}>()
</script>

<style lang="scss">
.detail-pane {
  height: 100%;
  min-height: 0;
  min-width: 0;
}
.detail-pane__header {
  min-height: 56px;
  padding: 4px 8px 4px 16px;
  gap: 4px;
}
.detail-pane__toolbar {
  padding: 0 16px 8px;
}
.detail-pane__body {
  min-height: 0;
  border-top: 1px solid
    var(
      --md-sys-color-outline-variant,
      var(--app-separator, rgba(0, 0, 0, 0.12))
    );
}
.detail-pane__footer {
  border-top: 1px solid
    var(
      --md-sys-color-outline-variant,
      var(--app-separator, rgba(0, 0, 0, 0.12))
    );
  padding: 4px 8px;
}
</style>
