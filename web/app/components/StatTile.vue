<script setup lang="ts">
withDefaults(defineProps<{
  label: string
  value: string
  hint?: string
  tone?: 'default' | 'success' | 'warning' | 'error'
  loading?: boolean
}>(), { tone: 'default' })

const dot = {
  default: 'bg-dimmed',
  success: 'bg-success',
  warning: 'bg-warning',
  error: 'bg-error',
}
</script>

<template>
  <div class="bg-surface px-5 py-6">
    <p class="flex items-center gap-2 font-mono text-[11px] uppercase tracking-widest text-ink-muted">
      <span v-if="tone !== 'default'" class="size-1.5 rounded-full" :class="dot[tone]" aria-hidden="true" />{{ label }}
    </p>
    <USkeleton v-if="loading" class="mt-4 h-10 w-32" />
    <p
      v-else
      class="mt-4 truncate font-display font-semibold tabular-nums"
      :class="tone === 'error' ? 'text-error' : 'text-ink-primary'"
      style="font-size: clamp(1.75rem, 2.4vw, 2.5rem); line-height: 1; letter-spacing: var(--tracking-display)"
    >
      <ScrambleText :text="value" :duration="600" />
    </p>
    <p v-if="hint && !loading" class="mt-3 text-xs text-ink-muted">{{ hint }}</p>
  </div>
</template>
