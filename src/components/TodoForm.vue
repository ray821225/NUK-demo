<script setup lang="ts">
defineProps<{ modelValue: string }>()
const emit = defineEmits<{
  (e: 'update:modelValue', value: string): void
  (e: 'add'): void
}>()

function onInput(event: Event) {
  emit('update:modelValue', (event.target as HTMLInputElement).value)
}
</script>

<template>
  <form class="add" @submit.prevent="emit('add')">
    <input :value="modelValue" placeholder="要做什麼？" @input="onInput" />
    <button type="submit">新增</button>
  </form>
</template>
