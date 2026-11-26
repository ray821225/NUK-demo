<script setup lang="ts">
import { computed, ref } from "vue";
interface Todo {
  id: number;
  text: string;
  done: boolean;
}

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
function removeTodo(id: number) {
  todos.value = todos.value.filter((t) => t.id !== id);
}
</script>

<template>
  <main class="app">
    <h1>待辦清單</h1>
    <form class="add" @submit.prevent="addTodo">
      <input v-model="newText" placeholder="要做什麼？" />
      <button type="submit">新增</button>
    </form>

    <ul class="list">
      <li v-for="t in todos" :key="t.id" :class="{ done: t.done }">
        <label>
          <input v-model="t.done" type="checkbox" />
          <span>{{ t.text }}</span>
        </label>
        <button type="button" class="del" @click="removeTodo(t.id)">✕</button>
      </li>
      <li v-if="todos.length === 0" class="empty">目前沒有項目</li>
    </ul>
    <footer>還有 {{ remaining }} 項未完成</footer>
  </main>
</template>
