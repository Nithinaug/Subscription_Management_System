<script setup lang="ts">
import { methodLabel, type Charts, type Summary } from '~/types/finance'
import type { DashboardFilterValue } from './DashboardFilters.vue'

const api = useApi()
const toast = useToast()

const now = new Date()
const filters = ref<DashboardFilterValue>({
  from: isoDate(new Date(Date.UTC(now.getUTCFullYear(), now.getUTCMonth(), 1))),
  to: todayIso(),
  planId: 'all',
  customerId: undefined,
})
const planId = computed(() => (filters.value.planId === 'all' ? undefined : Number(filters.value.planId)))
const query = computed(() => ({ from: filters.value.from, to: filters.value.to, planId: planId.value, customerId: filters.value.customerId }))

const { data: summary, status: summaryStatus, refresh: refreshSummary, error: summaryError } = await useAsyncData(
  'dashboard-summary',
  () => api<{ data: Summary }>('/dashboard/summary', { query: query.value }).then(r => r.data),
  { watch: [query] },
)
const { data: charts, status: chartsStatus, refresh: refreshCharts } = await useAsyncData(
  'dashboard-charts',
  () => api<{ data: Charts }>('/dashboard/charts', { query: query.value }).then(r => r.data),
  { watch: [query] },
)
watch(summaryError, (err) => {
  if (err) toast.add({ title: 'Could not load dashboard', description: apiErrorMessage(err), color: 'error' })
})

const loading = computed(() => summaryStatus.value === 'pending' && !summary.value)
const s = computed(() => summary.value)

const statusLabels: Record<string, string> = {
  DRAFT: 'Draft', QUOTATION: 'Quotation', CONFIRMED: 'Confirmed', ACTIVE: 'Active', PAUSED: 'Paused', CLOSED: 'Closed',
}
const subscriptionBars = computed(() => (charts.value?.subscriptionsByStatus ?? []).map(r => ({ label: statusLabels[r.status] ?? r.status, value: r.count })))
const methodBars = computed(() => (charts.value?.paymentsByMethod ?? []).map(r => ({ label: methodLabel(r.method), value: r.amount, detail: `${r.count} payments` })))
const agingBars = computed(() => (charts.value?.aging ?? []).map(r => ({ label: `${r.bucket} days`, value: r.amount, detail: `${r.count} invoices` })))

const showTable = ref(false)

async function refreshAll() {
  await Promise.all([refreshSummary(), refreshCharts()])
}
</script>

<template>
  <div class="space-y-6">
    <FinanceDashboardFilters v-model="filters" />

    <StatGrid :cols="6">
      <FinanceKpiTile
        label="Active subscriptions" :loading="loading"
        :value="formatNumber(s?.activeSubscriptions)" :hint="`${formatNumber(s?.newSubscriptions)} started in this period`"
      />
      <FinanceKpiTile
        label="Monthly recurring revenue" :loading="loading"
        :value="formatMoney(s?.mrr)" :hint="`${formatMoney(s?.arr)} annual run rate · before tax`"
      />
      <FinanceKpiTile
        label="Revenue collected" :loading="loading"
        :value="formatMoney(s?.revenue)" :hint="`${formatNumber(s?.paymentsCount)} payments in this period`"
      />
      <FinanceKpiTile
        label="Invoiced" :loading="loading"
        :value="formatMoney(s?.invoiced)"
        :hint="`${formatNumber(s?.invoicesCount)} invoices · ${s?.collectionRate ?? 0}% collected`"
      />
      <FinanceKpiTile
        label="Outstanding" tone="warning" :loading="loading"
        :value="formatMoney(s?.outstanding)" :hint="`${formatNumber(s?.outstandingCount)} unpaid invoices, all dates`"
      />
      <FinanceKpiTile
        label="Overdue" tone="error" :loading="loading"
        :value="formatMoney(s?.overdue)" :hint="`${formatNumber(s?.overdueCount)} invoices past their due date`"
      />
    </StatGrid>

    <div class="grid gap-6 xl:grid-cols-[2fr_1fr]">
      <FinancePanel title="Invoiced vs collected" :subtitle="`12 months to ${formatDate(filters.to)}`">
        <template #actions>
          <UButton size="sm" color="neutral" variant="ghost" :icon="showTable ? 'i-lucide-chart-line' : 'i-lucide-table'" @click="showTable = !showTable">
            {{ showTable ? 'Chart' : 'Table' }}
          </UButton>
        </template>
        <USkeleton v-if="chartsStatus === 'pending' && !charts" class="h-72 w-full" />
        <template v-else-if="charts">
          <FinanceTrendChart v-if="!showTable" :monthly="charts.monthly" />
          <div v-else class="overflow-x-auto">
            <table class="w-full text-sm">
              <thead class="text-left text-muted">
                <tr><th class="py-1 font-medium">Month</th><th class="py-1 text-right font-medium">Invoiced</th><th class="py-1 text-right font-medium">Collected</th></tr>
              </thead>
              <tbody>
                <tr v-for="m in charts.monthly" :key="m.month" class="border-t border-default">
                  <td class="py-1">{{ formatMonth(m.month) }}</td>
                  <td class="py-1 text-right tabular-nums">{{ formatMoney(m.invoiced) }}</td>
                  <td class="py-1 text-right tabular-nums">{{ formatMoney(m.collected) }}</td>
                </tr>
              </tbody>
            </table>
          </div>
        </template>
      </FinancePanel>

      <FinancePanel title="Customers to chase" subtitle="Largest overdue balances">
        <ScrollFade v-if="charts?.topOverdueCustomers.length" label="Customers with overdue balances" max-height="22rem">
          <ul class="divide-y divide-border-subtle">
            <li v-for="c in charts.topOverdueCustomers" :key="c.id" class="flex items-center justify-between gap-3 py-3 text-sm first:pt-0">
              <div class="min-w-0">
                <p class="truncate text-ink-primary">{{ c.name }}</p>
                <p class="font-mono text-[11px] uppercase tracking-widest text-ink-muted">{{ c.invoices }} invoice{{ c.invoices === 1 ? '' : 's' }}</p>
              </div>
              <span class="font-mono font-medium tabular-nums text-error">{{ formatMoney(c.amount) }}</span>
            </li>
          </ul>
        </ScrollFade>
        <UEmpty v-else icon="i-lucide-check-circle" title="No overdue customers" />
      </FinancePanel>
    </div>

    <div class="grid divide-y divide-border-subtle border border-border-subtle bg-surface lg:grid-cols-3 lg:divide-x lg:divide-y-0">
      <FinancePanel flat title="Overdue by age" subtitle="Balance owed, by days past due">
        <FinanceBarList v-if="charts" label="Overdue" :items="agingBars" format="money" series="series2" />
      </FinancePanel>
      <FinancePanel flat title="Payments by method" subtitle="Collected in this period">
        <FinanceBarList v-if="charts && methodBars.length" label="Collected" :items="methodBars" format="money" />
        <UEmpty v-else-if="charts" icon="i-lucide-wallet" title="No payments in this period" />
      </FinancePanel>
      <FinancePanel flat title="Subscriptions by status" subtitle="Matching plan and customer">
        <FinanceBarList v-if="charts" label="Subscriptions" :items="subscriptionBars" />
      </FinancePanel>
    </div>

    <FinanceOverdueTable :plan-id="planId" :customer-id="filters.customerId" @changed="refreshAll" />
  </div>
</template>
