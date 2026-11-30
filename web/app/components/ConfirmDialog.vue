<script setup lang="ts">
const props = defineProps<{ title: string, description: string, confirmLabel: string, loading?: boolean }>()
const open = defineModel<boolean>('open', { required: true })
const emit = defineEmits<{ confirm: [] }>()

// destructive actions need a deliberate hold, so a stray click cannot trigger them
const HOLD_MS = 700
const holding = ref(false)
let timer: ReturnType<typeof setTimeout> | undefined

function startHold() {
  if (props.loading) return
  holding.value = true
  timer = setTimeout(() => {
    holding.value = false
    emit('confirm')
  }, HOLD_MS)
}

function cancelHold() {
  clearTimeout(timer)
  holding.value = false
}

// a click with no pointer (detail 0) comes from the keyboard, which confirms straight away
function onClick(event: MouseEvent) {
  if (event.detail === 0 && !props.loading) emit('confirm')
}

onBeforeUnmount(cancelHold)
</script>

<template>
  <UModal v-model:open="open" :title="title" :description="description">
    <template #footer>
      <div class="flex w-full items-center justify-between gap-3">
        <p class="text-xs text-muted">Hold the button to confirm, or press Enter.</p>
        <div class="flex gap-2">
          <UButton color="neutral" variant="outline" @click="open = false">Keep it</UButton>
          <UButton
            color="error"
            :loading="loading"
            class="relative select-none overflow-hidden"
            @pointerdown="startHold"
            @pointerup="cancelHold"
            @pointerleave="cancelHold"
            @pointercancel="cancelHold"
            @click="onClick"
          >
            <span
              class="absolute inset-0 origin-left bg-accent-ink/25"
              :style="{ transform: `scaleX(${holding ? 1 : 0})`, transition: `transform ${holding ? HOLD_MS : 150}ms linear` }"
              aria-hidden="true"
            />
            <span class="relative">{{ confirmLabel }}</span>
          </UButton>
        </div>
      </div>
    </template>
  </UModal>
</template>
