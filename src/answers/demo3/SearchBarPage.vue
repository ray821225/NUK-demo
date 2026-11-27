<script setup lang="ts">
import { computed, ref } from "vue";
import MiniSearchBar from "./MiniSearchBar.vue";
import type { SearchCourse } from "../../types";

const courses: SearchCourse[] = [
  {
    sn: 1,
    name: "程式設計",
    teacher: "王老師",
    dept: "資訊工程學系",
    credit: 3,
  },
  {
    sn: 2,
    name: "資料結構",
    teacher: "陳老師",
    dept: "資訊工程學系",
    credit: 3,
  },
  {
    sn: 3,
    name: "計算機概論",
    teacher: "王老師",
    dept: "資訊工程學系",
    credit: 2,
  },
  { sn: 4, name: "微積分", teacher: "李老師", dept: "應用數學系", credit: 3 },
  { sn: 5, name: "線性代數", teacher: "林老師", dept: "應用數學系", credit: 3 },
  { sn: 6, name: "體育", teacher: "張老師", dept: "體育系", credit: 0 },
];

const keyword = ref(""); // 輸入框的內容（v-model:keyword），打字時就會變
const dept = ref(""); // 下拉選單（v-model:dept），'' 代表全部系所；選了立刻篩選
const query = ref(""); // 按下查詢才更新

function search() {
  query.value = keyword.value.trim();
}

// 下拉選單的選項：從課程資料取出不重複的系所
const depts = computed(() => [...new Set(courses.map((c) => c.dept))]);

// query 或 dept 變了就自動重算
const results = computed(() =>
  courses.filter(
    (c) =>
      (c.name.includes(query.value) || c.teacher.includes(query.value)) &&
      (!dept.value || c.dept === dept.value),
  ),
);
</script>

<template>
  <main class="app">
    <h1>實作 3：搜尋列</h1>
    <MiniSearchBar
      v-model:keyword="keyword"
      v-model:dept="dept"
      :depts="depts"
      @submit="search"
    />

    <p class="hint">共 {{ results.length }} 筆</p>
    <ul class="list">
      <li v-for="c in results" :key="c.sn">
        <span>{{ c.name }}</span>
        <span class="list__meta"
          >{{ c.teacher }}｜{{ c.dept }}｜{{ c.credit }} 學分</span
        >
      </li>
      <li v-if="results.length === 0" class="empty">查無符合的課程</li>
    </ul>
  </main>
</template>
