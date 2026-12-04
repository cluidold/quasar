<template>
  <!-- exactly as high as the visible area between header and footer;
       the panes inside scroll on their own -->
  <q-page :style-fn="fitViewport" class="full-height-page column no-wrap">
    <slot />
  </q-page>
</template>

<script setup lang="ts">
const fitViewport = (offset: number, height: number) => ({
  height: `${height - offset}px`
})
</script>

<style lang="scss">
.full-height-page {
  padding: 16px;
  gap: 12px;
  overflow: hidden;
}
</style>
