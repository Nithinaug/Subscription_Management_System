<script setup lang="ts">
const benefits = [
  { title: 'Invoices that bill themselves', text: 'Every subscription is invoiced on its due date, once, with nothing skipped.' },
  { title: 'Taxes and discounts, automatically', text: 'Rules set by the admin apply to every line, so totals are right the first time.' },
  { title: 'Payments matched to invoices', text: 'See what is paid, what is outstanding and what is overdue at a glance.' },
]
</script>

<template>
  <div class="grid min-h-dvh lg:grid-cols-[1.1fr_1fr]">
    <aside class="relative hidden flex-col justify-between overflow-hidden bg-ink-primary p-12 text-accent-ink lg:flex">
      <NuxtLink to="/" aria-label="Brightloop home" class="w-fit"><BrandLogo :size="38" wordmark inverted /></NuxtLink>

      <div class="max-w-lg">
        <h2 class="font-display font-semibold" style="font-size: clamp(2.5rem, 4vw, 3.75rem); line-height: 0.98; letter-spacing: var(--tracking-display)">
          <span class="mask-line"><span>Recurring revenue,</span></span>
          <span class="mask-line"><span style="--delay: 80ms">on autopilot.</span></span>
        </h2>
        <p class="mt-5 max-w-sm text-accent-ink/70 text-pretty">One place for plans, subscriptions, invoices and payments.</p>

        <ol class="mt-12 divide-y divide-accent-ink/15 border-y border-accent-ink/15">
          <li v-for="(b, i) in benefits" :key="b.title" class="grid grid-cols-[2.5rem_1fr] gap-2 py-5">
            <span class="font-mono text-xs text-accent-ink/50">{{ String(i + 1).padStart(2, '0') }}</span>
            <div>
              <p class="font-display text-lg font-semibold tracking-tight">{{ b.title }}</p>
              <p class="mt-1 text-sm text-accent-ink/65">{{ b.text }}</p>
            </div>
          </li>
        </ol>
      </div>

      <p class="font-mono text-[11px] uppercase tracking-widest text-accent-ink/50">Brightloop Software · Subscription billing</p>
    </aside>

    <main class="relative flex flex-col items-center justify-center bg-default px-6 py-12">
      <div class="absolute right-4 top-4"><UColorModeButton /></div>
      <NuxtLink to="/" aria-label="Brightloop home" class="mb-10 lg:hidden"><BrandLogo :size="36" wordmark /></NuxtLink>
      <div class="w-full max-w-sm">
        <slot />
      </div>
    </main>
  </div>
</template>
