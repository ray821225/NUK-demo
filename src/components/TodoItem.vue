<script setup lang="ts">
import type { Todo } from "../types";

defineProps<{ todo: Todo }>();
const emit = defineEmits<{
  (e: "toggle", id: number): void;
  (e: "remove", id: number): void;
}>();

// defineProps(["todo"]);
// const emit = defineEmits(["toggle", "remove"]);
//without TS
</script>

<template>
  <li :class="{ done: todo.done }">
    <label>
      <input
        :checked="todo.done"
        type="checkbox"
        @change="emit('toggle', todo.id)"
      />
      <span>{{ todo.text }}</span>
    </label>
    <button type="button" class="del" @click="emit('remove', todo.id)">
      ✕
    </button>
  </li>
</template>
