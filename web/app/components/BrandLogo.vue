<script setup lang="ts">
// Brightloop mark: a loop with an arrow (recurring billing), on a solid accent tile
withDefaults(defineProps<{ size?: number, wordmark?: boolean, inverted?: boolean }>(), { size: 32, wordmark: false, inverted: false })
</script>

<template>
  <span class="inline-flex items-center gap-2.5">
    <svg :width="size" :height="size" viewBox="0 0 32 32" fill="none" aria-hidden="true" class="shrink-0 text-accent-ink">
      <rect width="32" height="32" rx="2" style="fill: var(--accent-alt)" />
      <path d="M21.6 10.4A7.6 7.6 0 1 0 23.6 16" stroke="currentColor" stroke-width="2.6" stroke-linecap="square" />
      <path d="M23.8 7.6v4.6h-4.6" stroke="currentColor" stroke-width="2.6" stroke-linecap="square" stroke-linejoin="miter" />
    </svg>
    <span v-if="wordmark" class="text-[15px] font-semibold tracking-tight" :class="inverted ? 'text-accent-ink' : 'text-highlighted'">Brightloop</span>
  </span>
</template>
