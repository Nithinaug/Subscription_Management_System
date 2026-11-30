<script setup lang="ts">
// A scroll area with soft fades at the top and bottom edge that show only while there is more to scroll to.
withDefaults(defineProps<{
  label: string
  maxHeight?: string
  fadeFrom?: 'from-surface' | 'from-default' | 'from-canvas'
  contentClass?: string
  live?: boolean
}>(), { fadeFrom: 'from-surface' })

const el = ref<HTMLElement>()
const content = ref<HTMLElement>()
const atTop = ref(true)
const atBottom = ref(true)
let observer: ResizeObserver | undefined

function update() {
  const node = el.value
  if (!node) return
  atTop.value = node.scrollTop <= 1
  atBottom.value = node.scrollTop + node.clientHeight >= node.scrollHeight - 1
}

onMounted(() => {
  update()
  observer = new ResizeObserver(update)
  if (el.value) observer.observe(el.value)
  if (content.value) observer.observe(content.value)
})
onBeforeUnmount(() => observer?.disconnect())

defineExpose({ el })
</script>

<template>
  <div class="relative min-h-0">
    <!-- a keyboard-reachable scroll region, so the content can be scrolled without a mouse -->
    <div
      ref="el"
      class="h-full overflow-y-auto overscroll-contain focus-visible:outline-2 focus-visible:-outline-offset-2 focus-visible:outline-primary"
      :style="maxHeight ? { maxHeight } : undefined"
      role="region"
      tabindex="0"
      :aria-label="label"
      :aria-live="live ? 'polite' : undefined"
      @scroll.passive="update"
    >
      <div ref="content" :class="contentClass">
        <slot />
      </div>
    </div>
    <div
      class="pointer-events-none absolute inset-x-0 top-0 h-10 bg-linear-to-b to-transparent transition-opacity duration-150"
      :class="[fadeFrom, atTop ? 'opacity-0' : 'opacity-100']"
      aria-hidden="true"
    />
    <div
      class="pointer-events-none absolute inset-x-0 bottom-0 h-10 bg-linear-to-t to-transparent transition-opacity duration-150"
      :class="[fadeFrom, atBottom ? 'opacity-0' : 'opacity-100']"
      aria-hidden="true"
    />
  </div>
</template>
