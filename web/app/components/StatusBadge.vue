<script setup lang="ts">
// overdue replaces the shown status, for confirmed invoices that are past their due date
const props = defineProps<{ status: string, overdue?: boolean }>()

type Tone = 'neutral' | 'info' | 'primary' | 'success' | 'warning' | 'error'

// shared by subscription, invoice and request statuses
const tones: Record<string, Tone> = {
  DRAFT: 'neutral',
  QUOTATION: 'neutral',
  CONFIRMED: 'warning',
  ACTIVE: 'success',
  PAUSED: 'warning',
  CLOSED: 'neutral',
  PAID: 'success',
  CANCELLED: 'neutral',
  OVERDUE: 'error',
  PENDING: 'warning',
  APPROVED: 'success',
  REJECTED: 'error',
}

const dots: Record<Tone, string> = {
  neutral: 'bg-dimmed',
  info: 'bg-info',
  primary: 'bg-primary',
  success: 'bg-success',
  warning: 'bg-warning',
  error: 'bg-error',
}

const shown = computed(() => (props.overdue ? 'OVERDUE' : props.status))
const tone = computed(() => tones[shown.value] ?? 'neutral')
// 'BANK_TRANSFER' -> 'Bank transfer'
const label = computed(() => {
  const text = shown.value.replaceAll('_', ' ').toLowerCase()
  return text.charAt(0).toUpperCase() + text.slice(1)
})
</script>

<template>
  <UBadge color="neutral" variant="outline" class="gap-1.5" :class="{ 'font-semibold text-error': tone === 'error' }">
    <span class="size-1.5 rounded-full" :class="dots[tone]" aria-hidden="true" />
    <ScrambleText :text="label" letters :duration="450" :animate-on-mount="false" />
  </UBadge>
</template>
