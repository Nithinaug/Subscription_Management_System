<script setup lang="ts">
defineProps<{ title: string, description?: string, back?: { label: string, to: string } }>()
</script>

<template>
  <UDashboardPanel>
    <template #header>
      <!-- only the mobile menu button lives here; on desktop the heading row carries everything -->
      <UDashboardNavbar :ui="{ root: 'lg:hidden' }" />
    </template>

    <template #body>
      <div class="stagger mx-auto w-full max-w-(--ui-container) space-y-8">
        <header class="flex flex-wrap items-end justify-between gap-x-6 gap-y-4 border-b border-border-subtle pb-6">
          <div class="min-w-0 space-y-3">
            <NuxtLink v-if="back" :to="back.to" class="inline-flex items-center gap-1.5 font-mono text-[11px] uppercase tracking-widest text-muted hover:text-highlighted">
              <UIcon name="i-lucide-arrow-left" class="size-3.5" /> {{ back.label }}
            </NuxtLink>
            <h1
              class="font-display font-semibold text-ink-primary"
              style="font-size: clamp(2rem, 3.8vw, 3.25rem); line-height: 1; letter-spacing: var(--tracking-display)"
            >
              {{ title }}
            </h1>
            <p v-if="description" class="max-w-2xl text-sm text-muted">{{ description }}</p>
          </div>
          <div class="flex flex-wrap items-center gap-2">
            <slot name="actions" />
          </div>
        </header>
        <slot />
      </div>
    </template>
  </UDashboardPanel>
</template>
