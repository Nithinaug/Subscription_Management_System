<script setup lang="ts">
// Public landing page. Logged-in users never see it: the route middleware sends them to their dashboard.
definePageMeta({ layout: 'landing' })
useSeoMeta({
  title: 'Brightloop: subscription billing on autopilot',
  description: 'Plans, subscriptions, recurring invoices, taxes, discounts and payments in one place.',
})

const facts = [
  { value: '1', text: 'invoice per subscription period, however often billing runs' },
  { value: '3', text: 'roles on one login: admin, staff and customer' },
  { value: '5', text: 'subscription states, from draft to closed' },
  { value: '0', text: 'spreadsheets to reconcile at quarter end' },
]

const features = [
  { title: 'Products, variants and plans', text: 'Sell software by the month or year. Brand variants add to the price, and plans carry minimum quantities and availability dates.' },
  { title: 'Quotations to subscriptions', text: 'Start from a template, then move through Draft, Quotation, Confirmed, Active and Closed. Everyone sees where each one stands.' },
  { title: 'Billing that runs itself', text: 'Invoices are generated from subscriptions on billing day, each period exactly once, with catch-up for anything that was missed.' },
  { title: 'Taxes and discounts', text: 'Rules set by the admin apply to every line, show up on the next invoice, and stop when they expire or run out.' },
  { title: 'Payments and overdue tracking', text: 'Record payments against invoices, see what is paid and what is outstanding, and send reminders before it becomes lost revenue.' },
  { title: 'A finance dashboard', text: 'Active subscriptions, recurring revenue, collections and overdue invoices in one view, with filters and a summary.' },
]

const steps = [
  { title: 'Set up the catalog', text: 'Add products, variants, plans, taxes and discount rules once.' },
  { title: 'Create subscriptions', text: 'Quote from a template, then confirm and activate with a click.' },
  { title: 'Bill automatically', text: 'Invoices appear on their due dates, ready to confirm, send or print as a PDF.' },
  { title: 'Collect and report', text: 'Match payments to invoices and watch revenue and overdue balances update.' },
]

const roles = [
  { name: 'Admin', tagline: 'Controls the whole system', points: ['Products, plans, taxes and discounts', 'Staff accounts and access', 'Full audit log of changes'] },
  { name: 'Staff', tagline: 'Runs the day-to-day', points: ['Subscriptions and quotations', 'Invoices, payments and reminders', 'Customer pause and plan requests'] },
  { name: 'Customer', tagline: 'Self-service portal', points: ['See their own subscriptions', 'Download invoices as PDF', 'Request a pause or plan change'] },
]

const pad = (n: number) => String(n + 1).padStart(2, '0')
</script>

<template>
  <main>
    <!-- hero -->
    <section class="border-b border-border-subtle">
      <div class="mx-auto max-w-6xl border-x border-border-subtle">
        <div class="flex justify-between border-b border-border-subtle px-4 py-2.5 font-mono text-[11px] uppercase tracking-widest text-ink-muted sm:px-8">
          <span>Subscription billing</span>
          <span class="hidden sm:inline">Brightloop Software</span>
          <span>FY 2026</span>
        </div>

        <div class="px-4 pb-12 pt-12 sm:px-8 lg:pt-20">
          <h1
            class="font-display font-semibold text-ink-primary"
            style="font-size: clamp(2.75rem, 8.4vw, 7.25rem); line-height: 0.92; letter-spacing: var(--tracking-display)"
          >
            <span class="mask-line"><span>Invoices that</span></span>
            <span class="mask-line"><span class="text-accent" style="--delay: 80ms">bill themselves.</span></span>
          </h1>

          <div class="mt-10 flex flex-col gap-8 md:flex-row md:items-end md:justify-between">
            <p class="max-w-md text-lg text-ink-muted text-pretty">
              Plans, subscriptions, invoices, taxes, discounts and payments in one place. Brightloop bills every customer
              on time, once.
            </p>
            <div class="flex flex-wrap items-center gap-4">
              <LandingTactileButton to="/signup" icon="i-lucide-arrow-right">Get started</LandingTactileButton>
              <LandingTactileButton to="/login" variant="outline">Sign in</LandingTactileButton>
            </div>
          </div>
        </div>

        <div class="border-t border-border-subtle bg-subtle px-4 py-12 sm:px-8 lg:py-16">
          <LandingInvoice />
        </div>
      </div>
    </section>

    <!-- facts -->
    <section class="border-b border-border-subtle">
      <div class="mx-auto grid max-w-6xl grid-cols-2 border-x border-border-subtle lg:grid-cols-4">
        <LandingReveal v-for="(fact, i) in facts" :key="fact.value" :delay="i * 60" class="border-border-subtle px-4 py-8 sm:px-8 [&:nth-child(n+3)]:border-t lg:[&:nth-child(n+3)]:border-t-0 [&:not(:nth-child(2n+1))]:border-l lg:[&:not(:first-child)]:border-l">
          <p class="font-display text-6xl font-semibold tracking-tight text-ink-primary">{{ fact.value }}</p>
          <p class="mt-3 max-w-[18ch] text-sm text-ink-muted">{{ fact.text }}</p>
        </LandingReveal>
      </div>
    </section>

    <!-- features -->
    <section id="features" class="border-b border-border-subtle">
      <div class="mx-auto grid max-w-6xl border-x border-border-subtle lg:grid-cols-[1fr_2fr]">
        <div class="px-4 py-16 sm:px-8 lg:py-24">
          <div class="lg:sticky lg:top-28">
            <p class="font-mono text-[11px] uppercase tracking-widest text-ink-muted">What it does</p>
            <h2 class="mt-4 font-display text-4xl font-semibold tracking-tight text-balance text-ink-primary">
              Everything a subscription business runs on
            </h2>
          </div>
        </div>

        <ul class="divide-y divide-border-subtle border-t border-border-subtle lg:border-l lg:border-t-0">
          <li v-for="(f, i) in features" :key="f.title">
            <LandingReveal :delay="i * 40">
              <div class="group relative isolate grid gap-x-6 gap-y-2 px-4 py-8 before:absolute before:inset-0 before:-z-10 before:bg-subtle before:opacity-0 before:transition-opacity hover:before:opacity-100 sm:grid-cols-[3rem_1fr] sm:px-8">
                <span class="font-mono text-xs text-ink-muted">{{ pad(i) }}</span>
                <div>
                  <h3 class="flex items-center justify-between gap-4 font-display text-xl font-semibold tracking-tight text-ink-primary">
                    {{ f.title }}
                    <UIcon name="i-lucide-arrow-right" class="size-5 shrink-0 -translate-x-2 text-accent opacity-0 transition-[transform,opacity] duration-200 group-hover:translate-x-0 group-hover:opacity-100" />
                  </h3>
                  <p class="mt-2 max-w-xl text-sm leading-relaxed text-ink-muted">{{ f.text }}</p>
                </div>
              </div>
            </LandingReveal>
          </li>
        </ul>
      </div>
    </section>

    <!-- how it works -->
    <section id="how" class="border-b border-border-subtle">
      <div class="mx-auto max-w-6xl border-x border-border-subtle px-4 py-16 sm:px-8 lg:py-24">
        <p class="font-mono text-[11px] uppercase tracking-widest text-ink-muted">How it works</p>
        <h2 class="mt-4 max-w-2xl font-display text-4xl font-semibold tracking-tight text-balance text-ink-primary">
          From a new product to money in the bank
        </h2>

        <ol class="mt-14 grid gap-10 sm:grid-cols-2 lg:grid-cols-4">
          <li v-for="(step, i) in steps" :key="step.title">
            <LandingReveal :delay="i * 120">
              <div class="draw h-0.5 bg-accent-alt" aria-hidden="true" />
              <p class="mt-5 font-mono text-xs text-ink-muted">{{ pad(i) }}</p>
              <h3 class="mt-2 font-display text-xl font-semibold tracking-tight text-ink-primary">{{ step.title }}</h3>
              <p class="mt-2 text-sm leading-relaxed text-ink-muted">{{ step.text }}</p>
            </LandingReveal>
          </li>
        </ol>
      </div>
    </section>

    <!-- roles -->
    <section id="roles" class="border-b border-border-subtle">
      <div class="mx-auto max-w-6xl border-x border-border-subtle">
        <div class="px-4 pb-10 pt-16 sm:px-8 lg:pt-24">
          <p class="font-mono text-[11px] uppercase tracking-widest text-ink-muted">Built for your whole team</p>
          <h2 class="mt-4 max-w-2xl font-display text-4xl font-semibold tracking-tight text-balance text-ink-primary">
            One sign-in, the right view for everyone
          </h2>
        </div>

        <div class="grid divide-border-subtle border-t border-border-subtle md:grid-cols-3 md:divide-x">
          <LandingReveal v-for="(role, i) in roles" :key="role.name" :delay="i * 80" class="border-b border-border-subtle px-4 py-10 last:border-b-0 sm:px-8 md:border-b-0">
            <p class="font-mono text-[11px] uppercase tracking-widest text-ink-muted">Role {{ pad(i) }}</p>
            <h3 class="mt-3 font-display text-3xl font-semibold tracking-tight text-ink-primary">{{ role.name }}</h3>
            <p class="mt-1 text-sm text-ink-muted">{{ role.tagline }}</p>
            <ul class="mt-6 space-y-2.5">
              <li v-for="point in role.points" :key="point" class="flex gap-3 text-sm text-ink-primary">
                <span class="font-mono text-ink-muted" aria-hidden="true">-</span>{{ point }}
              </li>
            </ul>
          </LandingReveal>
        </div>
      </div>
    </section>

    <!-- closing call to action -->
    <section class="bg-ink-primary text-accent-ink">
      <div class="mx-auto flex max-w-6xl flex-col gap-10 px-4 py-20 sm:px-8 lg:flex-row lg:items-end lg:justify-between lg:py-28">
        <LandingReveal>
          <h2 class="max-w-3xl font-display font-semibold text-balance" style="font-size: clamp(2.25rem, 5vw, 4.25rem); line-height: 0.98; letter-spacing: var(--tracking-display)">
            Stop typing invoices.
          </h2>
          <p class="mt-5 max-w-md text-accent-ink/70 text-pretty">
            Create an account to see your subscriptions and invoices, or sign in to pick up where you left off.
          </p>
        </LandingReveal>
        <div class="flex flex-wrap items-center gap-3">
          <UButton to="/signup" size="xl" trailing-icon="i-lucide-arrow-right" class="!bg-accent-ink !text-ink-primary hover:!bg-accent-ink/90">Get started</UButton>
          <UButton to="/login" size="xl" variant="outline" class="!text-accent-ink !ring-accent-ink/40 hover:!bg-accent-ink/10">Sign in</UButton>
        </div>
      </div>
    </section>
  </main>
</template>
