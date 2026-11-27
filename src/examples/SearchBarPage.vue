<script setup lang="ts">
import { ref } from "vue";
import MiniSearchBar from "../components/MiniSearchBar.vue";
import type { Chip } from "../types";

const keyword = ref("");
const chips = ref<Chip[]>([
  { key: "dept", text: "資訊工程學系" },
  { key: "credit", text: "3 學分" },
]);

function search() {
  console.log("查詢", keyword.value);
}
function removeChip(key: string) {
  chips.value = chips.value.filter((c) => c.key !== key);
}
</script>

<template>
  <main class="app">
    <h1>實作 3：搜尋列</h1>
    <MiniSearchBar
      v-model:keyword="keyword"
      :chips="chips"
      @submit="search"
      @remove-chip="removeChip"
    />
    <p class="hint">按「查詢」或 Enter，查詢的關鍵字會印在 F12 的 Console。</p>
    <footer>目前關鍵字：{{ keyword || "（空）" }}</footer>
  </main>
</template>
