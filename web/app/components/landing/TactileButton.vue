<script setup lang="ts">
// A button with a visible bottom edge that the face presses down into.
withDefaults(defineProps<{ to?: string, variant?: 'solid' | 'outline', icon?: string, disabled?: boolean }>(), { variant: 'solid' })
const NuxtLink = resolveComponent('NuxtLink')
</script>

<template>
  <component
    :is="to ? NuxtLink : 'button'"
    :to="to"
    :type="to ? undefined : 'button'"
    :disabled="to ? undefined : disabled"
    class="group inline-block rounded-outer bg-ink-primary outline-offset-2 focus-visible:outline-2 focus-visible:outline-accent-alt disabled:cursor-not-allowed"
  >
    <span
      class="inline-flex w-full -translate-y-1 items-center justify-center gap-2 rounded-outer px-5 py-3 text-sm font-semibold transition-transform duration-90 ease-out group-active:translate-y-0 group-disabled:-translate-y-0.5 group-disabled:opacity-70"
      :class="variant === 'solid' ? 'bg-accent text-accent-ink' : 'bg-surface text-ink-primary ring-1 ring-border-strong'"
    >
      <slot />
      <UIcon v-if="icon" :name="icon" class="size-4" />
    </span>
  </component>
</template>
