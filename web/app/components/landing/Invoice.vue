<script setup lang="ts">
// Illustration of the product's one promise: run billing twice, get one invoice (not live data).
type Phase = 'printing' | 'idle' | 'checking' | 'blocked'

const rows = [
  { item: 'Pro plan, monthly', qty: '1', unit: '2,400.00', amount: '2,400.00' },
  { item: 'Extra seats', qty: '3', unit: '300.00', amount: '900.00' },
  { item: 'Discount WELCOME10', qty: '', unit: '', amount: '-330.00' },
  { item: 'GST 18%', qty: '', unit: '', amount: '534.60' },
]
const total = '₹3,504.60'
const columns = 'grid-cols-[1fr_2.5rem_6.5rem] sm:grid-cols-[1fr_4rem_7rem_8rem]'

const phase = ref<Phase>('printing')
const timers: ReturnType<typeof setTimeout>[] = []
const later = (fn: () => void, ms: number) => timers.push(setTimeout(fn, ms))

onMounted(() => later(() => (phase.value = 'idle'), 2700))
onBeforeUnmount(() => timers.forEach(clearTimeout))

function runAgain() {
  if (phase.value !== 'idle') return
  phase.value = 'checking'
  later(() => {
    phase.value = 'blocked'
    later(() => (phase.value = 'idle'), 2400)
  }, 700)
}

const label = computed(() => ({
  printing: 'Printing...',
  idle: 'Run billing again',
  checking: 'Checking the period...',
  blocked: 'Nothing new to bill',
})[phase.value])
</script>

<template>
  <div class="mx-auto w-full max-w-4xl">
    <div class="relative z-10 h-3 rounded-outer bg-ink-muted" aria-hidden="true" />

    <div class="-mt-1 overflow-hidden px-3 pb-1">
      <article class="paper relative bg-surface px-5 pb-10 pt-8 font-mono text-xs text-ink-primary ring-1 ring-border-subtle sm:px-10" aria-label="Sample invoice INV/2026/00042">
        <div class="flex items-start justify-between gap-4">
          <div>
            <p class="font-display text-3xl font-semibold uppercase tracking-tight">Invoice</p>
            <p class="mt-3 text-ink-muted">Northwind Traders<br>01 Nov to 30 Nov 2026</p>
          </div>
          <div class="text-right">
            <p class="text-sm font-semibold">INV/2026/00042</p>
            <p class="mt-1 text-ink-muted">Net 15</p>
          </div>
        </div>

        <div class="mt-8 border-t border-dashed border-border-strong">
          <p class="grid gap-4 py-3 uppercase tracking-widest text-ink-muted" :class="columns">
            <span>Item</span><span class="text-right">Qty</span><span class="hidden text-right sm:block">Unit</span><span class="text-right">Amount</span>
          </p>
          <p
            v-for="(row, i) in rows"
            :key="row.item"
            class="print-line grid gap-4 border-t border-border-subtle py-3"
            :class="columns"
            :style="{ '--i': i }"
          >
            <span>{{ row.item }}</span>
            <span class="text-right tabular-nums">{{ row.qty }}</span>
            <span class="hidden text-right tabular-nums sm:block">{{ row.unit }}</span>
            <span class="text-right tabular-nums">{{ row.amount }}</span>
          </p>
        </div>

        <div class="mt-4 flex items-baseline justify-between border-t border-dashed border-border-strong pt-5">
          <span class="uppercase tracking-widest text-ink-muted">Total due</span>
          <ScrambleText :text="total" :delay="1500" class="font-display text-4xl font-semibold" />
        </div>

        <span class="absolute -left-2 bottom-5 size-4 rounded-full bg-subtle" aria-hidden="true" />
        <span class="absolute -right-2 bottom-5 size-4 rounded-full bg-subtle" aria-hidden="true" />

        <span
          class="pointer-events-none absolute right-6 top-[44%] -rotate-12 scale-125 rounded-outer border-2 border-accent px-4 py-1.5 text-sm font-bold uppercase tracking-widest text-accent opacity-0 transition-[opacity,transform] duration-150 ease-out data-[on=true]:scale-100 data-[on=true]:opacity-100 sm:right-16"
          :data-on="phase === 'blocked'"
          aria-hidden="true"
        >
          Already billed
        </span>
      </article>
    </div>

    <p class="mt-6 text-center font-mono text-xs uppercase tracking-widest text-ink-muted" aria-live="polite">
      {{ phase === 'blocked' ? 'One invoice per period. No duplicate.' : 'Run billing twice. Get one invoice.' }}
    </p>
    <div class="mt-4 flex justify-center">
      <LandingTactileButton :disabled="phase !== 'idle'" variant="outline" @click="runAgain">{{ label }}</LandingTactileButton>
    </div>
  </div>
</template>
