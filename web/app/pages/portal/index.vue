<script setup lang="ts">
interface Subscription {
  id: number
  number: string
  status: string
  startDate: string
  expiryDate: string | null
  nextInvoiceDate: string | null
  recurringTotal: string
  plan: { id: number, name: string, billingPeriod: string }
}

interface InvoiceSummary {
  status: string
  total: string
  amountPaid: string
  overdue: boolean
}

const api = useApi()
const auth = useAuthStore()

const { data: subscriptions, status } = await useAsyncData(
  'portal-subscriptions',
  () => api<{ data: Subscription[] }>('/portal/subscriptions').then((res) => res.data),
  { default: () => [] },
)
const { data: invoices } = await useAsyncData(
  'portal-home-invoices',
  () => api<{ data: InvoiceSummary[] }>('/portal/invoices', { query: { status: 'CONFIRMED' } }).then((res) => res.data),
  { default: () => [] },
)

const loading = computed(() => status.value === 'pending')
const firstName = computed(() => auth.user?.name?.split(' ')[0] ?? '')
const greeting = computed(() => {
  const hour = new Date().getHours()
  return hour < 12 ? 'Good morning' : hour < 18 ? 'Good afternoon' : 'Good evening'
})

const active = computed(() => subscriptions.value.filter((s) => s.status === 'ACTIVE'))
const nextInvoice = computed(() =>
  active.value
    .filter((s) => s.nextInvoiceDate)
    .sort((a, b) => a.nextInvoiceDate!.localeCompare(b.nextInvoiceDate!))[0],
)
const outstanding = computed(() => invoices.value.reduce((sum, i) => sum + Number(i.total) - Number(i.amountPaid), 0))
const overdueCount = computed(() => invoices.value.filter((i) => i.overdue).length)

const periodLabel: Record<string, string> = { DAILY: 'day', WEEKLY: 'week', MONTHLY: 'month', YEARLY: 'year' }

const DAY = 86_400_000
const daysUntil = (value: string) => Math.ceil((new Date(value).getTime() - Date.now()) / DAY)

// how far through the current billing cycle we are, from the previous invoice date to the next
function cycleProgress(sub: Subscription) {
  if (sub.status !== 'ACTIVE' || !sub.nextInvoiceDate) return null
  const next = new Date(sub.nextInvoiceDate)
  const start = new Date(next)
  if (sub.plan.billingPeriod === 'DAILY') start.setUTCDate(start.getUTCDate() - 1)
  else if (sub.plan.billingPeriod === 'WEEKLY') start.setUTCDate(start.getUTCDate() - 7)
  else if (sub.plan.billingPeriod === 'MONTHLY') start.setUTCMonth(start.getUTCMonth() - 1)
  else start.setUTCFullYear(start.getUTCFullYear() - 1)
  const done = (Date.now() - start.getTime()) / (next.getTime() - start.getTime())
  return Math.min(100, Math.max(0, Math.round(done * 100)))
}

function nextLine(sub: Subscription) {
  if (sub.status === 'PAUSED') return 'Billing is paused'
  if (!sub.nextInvoiceDate) return sub.status === 'CLOSED' ? 'This subscription has ended' : 'No invoice scheduled yet'
  const days = daysUntil(sub.nextInvoiceDate)
  return days <= 0 ? 'Next invoice is due today' : `Next invoice in ${days} day${days === 1 ? '' : 's'}`
}
</script>

<template>
  <AppPage title="My subscriptions" :description="`${greeting}, ${firstName}. Here is where your subscriptions and invoices stand today.`">
    <UAlert
      v-if="overdueCount"
      color="error"
      variant="subtle"
      icon="i-lucide-clock-alert"
      :title="`${overdueCount} overdue invoice${overdueCount === 1 ? '' : 's'}`"
      description="Pay them to keep your subscriptions running without interruption."
      :actions="[{ label: 'Review and pay', to: '/portal/invoices?filter=OVERDUE', color: 'error', variant: 'solid' }]"
    />

    <StatGrid>
      <StatTile
        label="Active subscriptions"
        :loading="loading"
        :value="String(active.length)"
        :hint="`${subscriptions.length} in total`"
      />
      <StatTile
        label="Next invoice"
        :loading="loading"
        :value="nextInvoice ? formatDate(nextInvoice.nextInvoiceDate) : '—'"
        :hint="nextInvoice ? `${nextInvoice.plan.name} · ${nextInvoice.number}` : 'Nothing scheduled'"
      />
      <StatTile
        label="Outstanding balance"
        :tone="overdueCount ? 'error' : outstanding ? 'warning' : 'success'"
        :loading="loading"
        :value="formatMoney(outstanding)"
        :hint="overdueCount ? `${overdueCount} overdue invoice${overdueCount === 1 ? '' : 's'}` : outstanding ? 'Not yet due' : 'You are all paid up'"
      />
    </StatGrid>

    <div v-if="loading" class="grid gap-4 md:grid-cols-2">
      <USkeleton v-for="i in 2" :key="i" class="h-52 rounded-outer" />
    </div>

    <UEmpty
      v-else-if="!subscriptions.length"
      icon="i-lucide-repeat"
      title="No subscriptions yet"
      description="Once Brightloop sends you a quotation or starts a subscription, it will show up here."
    />

    <div v-else class="grid gap-px border border-border-subtle bg-border-subtle md:grid-cols-2 md:[&>*:last-child:nth-child(odd)]:col-span-2">
      <NuxtLink
        v-for="sub in subscriptions"
        :key="sub.id"
        :to="`/portal/subscriptions/${sub.id}`"
        class="group relative isolate block bg-surface p-6 outline-offset-[-2px] transition-transform before:absolute before:inset-0 before:-z-10 before:bg-subtle before:opacity-0 before:transition-opacity hover:before:opacity-100 active:scale-[0.99] focus-visible:outline-2 focus-visible:outline-primary"
      >
        <div class="flex items-center justify-between gap-3">
          <p class="truncate font-mono text-[11px] uppercase tracking-widest text-ink-muted">{{ sub.number }}</p>
          <StatusBadge :status="sub.status" />
        </div>
        <p class="mt-4 truncate font-display text-xl font-semibold tracking-tight text-ink-primary">{{ sub.plan.name }}</p>

        <p class="mt-5 font-display text-4xl font-semibold tabular-nums tracking-tight text-ink-primary">
          {{ formatMoney(sub.recurringTotal) }}
          <span class="font-ui text-sm font-normal text-ink-muted">/ {{ periodLabel[sub.plan.billingPeriod] }} + tax</span>
        </p>

        <div class="mt-6">
          <div v-if="cycleProgress(sub) !== null" class="h-1 overflow-hidden bg-accented" role="progressbar" :aria-valuenow="cycleProgress(sub)!" aria-valuemin="0" aria-valuemax="100" aria-label="Progress through the billing cycle">
            <div class="h-full origin-left bg-primary transition-transform duration-(--duration-theme)" :style="{ transform: `scaleX(${cycleProgress(sub)! / 100})` }" />
          </div>
          <div class="mt-3 flex items-center justify-between text-xs text-ink-muted">
            <span>{{ nextLine(sub) }}</span>
            <UIcon name="i-lucide-arrow-right" class="size-4 -translate-x-2 text-primary opacity-0 transition-[transform,opacity] duration-200 group-hover:translate-x-0 group-hover:opacity-100" />
          </div>
        </div>
      </NuxtLink>
    </div>
  </AppPage>
</template>
