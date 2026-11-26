<script setup lang="ts">
import { computed, ref } from "vue";
import TodoForm from "../components/TodoForm.vue";
import TodoItem from "../components/TodoItem.vue";
import type { Todo } from "../types";

const todos = ref<Todo[]>([
  { id: 1, text: "安裝 Node.js", done: true },
  { id: 2, text: "執行 npm run dev", done: false },
]);
const newText = ref("");

const remaining = computed(() => todos.value.filter((t) => !t.done).length);

function addTodo() {
  const text = newText.value.trim();
  if (!text) return;
  todos.value.push({ id: Date.now(), text, done: false });
  newText.value = "";
}
function toggleTodo(id: number) {
  const todo = todos.value.find((t) => t.id === id);
  if (todo) todo.done = !todo.done;
}
function removeTodo(id: number) {
  todos.value = todos.value.filter((t) => t.id !== id);
}
</script>

<template>
  <main class="app">
    <h1>待辦清單</h1>
    <TodoForm v-model="newText" @add="addTodo" />

    <ul class="list">
      <TodoItem
        v-for="t in todos"
        :key="t.id"
        :todo="t"
        @toggle="toggleTodo"
        @remove="removeTodo"
      />
      <li v-if="todos.length === 0" class="empty">目前沒有項目</li>
    </ul>
    <footer>還有 {{ remaining }} 項未完成</footer>
  </main>
</template>
