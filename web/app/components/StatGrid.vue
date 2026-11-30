<script setup lang="ts">
// Joins stat tiles into one hairline-divided strip instead of separate cards.
withDefaults(defineProps<{ cols?: 3 | 6 }>(), { cols: 3 })

// 3 tiles sit in one row, 6 tiles in a 3 by 2 block, so no row is left half empty
const layout = {
  3: 'sm:grid-cols-3',
  6: 'sm:grid-cols-2 lg:grid-cols-3',
}
</script>

<template>
  <div class="grid gap-px border border-border-subtle bg-border-subtle" :class="layout[cols]">
    <slot />
  </div>
</template>
