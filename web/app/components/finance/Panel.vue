<script setup lang="ts">
defineProps<{ title: string, subtitle?: string, flat?: boolean }>()
</script>

<template>
  <section :class="flat ? '' : 'border border-border-subtle bg-surface'">
    <header class="flex items-start justify-between gap-3 px-5 pt-5">
      <div>
        <h3 class="font-display text-lg font-semibold tracking-tight text-ink-primary">{{ title }}</h3>
        <p v-if="subtitle" class="mt-0.5 font-mono text-[11px] uppercase tracking-widest text-ink-muted">{{ subtitle }}</p>
      </div>
      <slot name="actions" />
    </header>
    <div class="p-5">
      <slot />
    </div>
  </section>
</template>
