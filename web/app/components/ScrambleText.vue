<script setup lang="ts">
// Characters start random and settle on the real text from left to right whenever the text changes.
const props = withDefaults(defineProps<{
  text: string
  delay?: number
  duration?: number
  letters?: boolean
  animateOnMount?: boolean
}>(), { delay: 0, duration: 700, letters: false, animateOnMount: true })

const isDigit = (c: string) => /\d/.test(c)
const scrambles = (c: string) => (props.letters ? /[A-Za-z0-9]/.test(c) : isDigit(c))
const randomDigit = () => String(Math.floor(Math.random() * 10))

function randomLike(c: string) {
  if (isDigit(c)) return randomDigit()
  const letter = String.fromCharCode(97 + Math.floor(Math.random() * 26))
  return c === c.toUpperCase() ? letter.toUpperCase() : letter
}

const scrambled = (text: string) => [...text].map((c) => (scrambles(c) ? randomLike(c) : c)).join('')

const shown = ref(props.animateOnMount ? scrambled(props.text) : props.text)
let frame = 0
let timer: ReturnType<typeof setTimeout> | undefined
let first = true

function run() {
  cancelAnimationFrame(frame)
  clearTimeout(timer)
  if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) {
    shown.value = props.text
    return
  }
  timer = setTimeout(() => {
    const chars = [...props.text]
    const total = chars.filter(scrambles).length || 1
    const begin = performance.now()
    const step = (now: number) => {
      const t = Math.min(1, (now - begin) / props.duration)
      let seen = 0
      shown.value = chars.map((c) => {
        if (!scrambles(c)) return c
        const settled = seen / total < t
        seen++
        return settled ? c : randomLike(c)
      }).join('')
      if (t < 1) frame = requestAnimationFrame(step)
      else shown.value = props.text
    }
    frame = requestAnimationFrame(step)
  }, props.delay)
}

watch(() => props.text, () => {
  if (first && !props.animateOnMount) {
    first = false
    return
  }
  first = false
  run()
}, { immediate: true })

onBeforeUnmount(() => {
  cancelAnimationFrame(frame)
  clearTimeout(timer)
})
</script>

<template>
  <span class="tabular-nums">
    <span aria-hidden="true">{{ shown }}</span>
    <span class="sr-only">{{ text }}</span>
  </span>
</template>
