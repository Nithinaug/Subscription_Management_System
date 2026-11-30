<script setup lang="ts">
// A button that eases open or closed when its label changes, such as Save to Saving...
// Only clip-path animates; the box itself changes size at the start or end, so nothing reflows mid-animation.
const props = withDefaults(defineProps<{ label: string, loading?: boolean, loadingLabel?: string }>(), { loadingLabel: 'Saving...' })

const text = computed(() => (props.loading ? props.loadingLabel : props.label))
const button = ref<{ $el: HTMLElement }>()
let animation: Animation | undefined

// 4px of room on the other sides keeps the focus outline from being clipped
const clip = (right: number) => `inset(-4px ${right}px -4px -4px)`
const reset = (el: HTMLElement) => {
  el.style.minWidth = ''
  el.style.justifyContent = ''
}

watch(text, async () => {
  const el = button.value?.$el
  if (!el || window.matchMedia('(prefers-reduced-motion: reduce)').matches) return
  const from = el.getBoundingClientRect().width
  animation?.cancel()
  reset(el)
  await nextTick()
  const to = el.getBoundingClientRect().width
  if (Math.abs(from - to) < 1) return
  const timing = { duration: 220, easing: 'cubic-bezier(0.2, 0, 0, 1)' }

  if (to > from) {
    animation = el.animate([{ clipPath: clip(to - from) }, { clipPath: clip(0) }], timing)
    return
  }
  // shrinking: keep the old width until the clip has closed in, then let the box collapse
  el.style.minWidth = `${from}px`
  el.style.justifyContent = 'flex-start'
  const closing = el.animate([{ clipPath: clip(0) }, { clipPath: clip(from - to) }], { ...timing, fill: 'forwards' })
  animation = closing
  closing.finished.then(() => {
    reset(el)
    closing.cancel()
  }).catch(() => {})
}, { flush: 'pre' })

onBeforeUnmount(() => animation?.cancel())
</script>

<template>
  <UButton ref="button" :loading="loading" class="whitespace-nowrap">
    <span :key="text" class="label-in">{{ text }}</span>
  </UButton>
</template>
