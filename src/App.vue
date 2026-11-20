<script setup>
import { ref, computed, watch } from "vue";

const STORAGE_KEY = "vue-todolist";

function load() {
  try {
    return JSON.parse(localStorage.getItem(STORAGE_KEY)) || [];
  } catch {
    return [];
  }
}

const todos = ref(load());
const newText = ref("");
const filter = ref("all"); // all | active | done
let nextId = Math.max(0, ...todos.value.map((t) => t.id)) + 1;

watch(todos, (v) => localStorage.setItem(STORAGE_KEY, JSON.stringify(v)), {
  deep: true,
});

const filtered = computed(() => {
  if (filter.value === "active") return todos.value.filter((t) => !t.done);
  if (filter.value === "done") return todos.value.filter((t) => t.done);
  return todos.value;
});
const remaining = computed(() => todos.value.filter((t) => !t.done).length);

function addTodo() {
  const text = newText.value.trim();
  if (!text) return;
  todos.value.push({ id: nextId++, text, done: false });
  newText.value = "";
}
function removeTodo(id) {
  todos.value = todos.value.filter((t) => t.id !== id);
}
function clearDone() {
  todos.value = todos.value.filter((t) => !t.done);
}
</script>

<template>
  <main class="app">
    <h1>待辦清單測試</h1>

    <form class="add" @submit.prevent="addTodo">
      <input v-model="newText" placeholder="要做什麼?" autofocus />
      <button type="submit">新增+</button>
    </form>

    <nav class="filters">
      <button :class="{ active: filter === 'all' }" @click="filter = 'all'">
        全部
      </button>
      <button
        :class="{ active: filter === 'active' }"
        @click="filter = 'active'"
      >
        未完成
      </button>
      <button :class="{ active: filter === 'done' }" @click="filter = 'done'">
        已完成
      </button>
    </nav>

    <ul class="list">
      <li v-for="t in filtered" :key="t.id" :class="{ done: t.done }">
        <label>
          <input type="checkbox" v-model="t.done" />
          <span>{{ t.text }}</span>
        </label>
        <button class="del" title="刪除" @click="removeTodo(t.id)">✕</button>
      </li>
      <li v-if="!filtered.length" class="empty">目前沒有項目</li>
    </ul>

    <footer>
      <span>還有 {{ remaining }} 項未完成</span>
      <button @click="clearDone" :disabled="remaining === todos.length">
        清除已完成
      </button>
    </footer>
  </main>
</template>
