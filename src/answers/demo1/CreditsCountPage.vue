<script setup lang="ts">
import { computed, ref } from "vue";

const courses = ref([
  { sn: 1, name: "程式設計", credit: 3, checked: false },
  { sn: 2, name: "微積分", credit: 3, checked: false },
  { sn: 3, name: "體育", credit: 0, checked: false },
  { sn: 4, name: "專題研究", credit: 2, checked: false },
]);

// 勾選改變 checked，total 就自動重算，不用手動加減
const total = computed(() =>
  courses.value.filter((c) => c.checked).reduce((sum, c) => sum + c.credit, 0),
);

// 只要把資料改掉，畫面上的勾選框就跟著取消
function clearAll() {
  courses.value.forEach((c) => (c.checked = false));
}
</script>

<template>
  <main class="app credit-demo">
    <ul>
      <li v-for="c in courses" :key="c.sn">
        <label>
          <input v-model="c.checked" type="checkbox" />
          {{ c.name }}（{{ c.credit }} 學分）
        </label>
      </li>
    </ul>
    <p>已選 {{ total }} 學分</p>
    <p v-if="total > 5" class="credit-warning">已超過 5 學分</p>
    <button type="button" @click="clearAll">全部取消</button>
  </main>
</template>

<style scoped>
.credit-demo ul {
  list-style: none;
  margin: 0 0 16px;
  padding: 0;
}
.credit-demo li {
  padding: 10px 4px;
  border-bottom: 1px solid #f0f0f0;
}
.credit-demo label {
  display: flex;
  align-items: center;
  gap: 8px;
  cursor: pointer;
}
.credit-demo p {
  margin: 0 0 8px;
  font-size: 16px;
}
.credit-warning {
  padding: 8px 12px;
  border-radius: 6px;
  background: #fef2f2;
  color: #ef4444;
}
</style>
