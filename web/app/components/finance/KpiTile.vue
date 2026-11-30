<script setup lang="ts">
// Dashboard tile; the look lives in the shared StatTile
defineProps<{
  label: string
  value: string
  hint?: string
  tone?: 'default' | 'success' | 'warning' | 'error'
  loading?: boolean
}>()
</script>

<template>
  <StatTile v-bind="$props" />
</template>
