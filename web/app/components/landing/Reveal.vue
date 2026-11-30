<script setup lang="ts">
// Fades its content up once, when it scrolls into view.
withDefaults(defineProps<{ delay?: number }>(), { delay: 0 })
const el = ref<HTMLElement>()
const seen = ref(false)
let observer: IntersectionObserver | undefined

onMounted(() => {
  if (!el.value || !('IntersectionObserver' in window)) {
    seen.value = true
    return
  }
  observer = new IntersectionObserver(([entry]) => {
    if (entry?.isIntersecting) {
      seen.value = true
      observer?.disconnect()
    }
  }, { threshold: 0.15 })
  observer.observe(el.value)
})
onBeforeUnmount(() => observer?.disconnect())
</script>

<template>
  <div ref="el" class="reveal" :class="{ in: seen }" :style="{ '--delay': `${delay}ms` }">
    <slot />
  </div>
</template>
