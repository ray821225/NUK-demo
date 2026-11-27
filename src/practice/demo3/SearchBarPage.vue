<script setup lang="ts">
import { ref } from "vue";
import type { SearchCourse } from "../../types";
// TODO 3：import 同資料夾的 MiniSearchBar.vue
// TODO 6：要用 computed 時，也從 vue import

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

const keyword = ref(""); // 輸入框的內容
const dept = ref(""); // 選中的系所，'' 代表全部系所

// TODO 5：準備「按下查詢才更新」的 query，以及 search() 把 keyword 存進 query
// TODO 6：results：用 computed 篩選 courses，課名或老師包含 query
// TODO 7：depts：用 computed 從 courses 取出不重複的系所（提示：new Set）
// TODO 9：results 再加一個條件：dept 是 '' 或與課程的系所相同
</script>

<template>
  <main class="app">
    <h1>實作 3：搜尋列</h1>
    <!-- TODO 3：放上 MiniSearchBar，用 v-model:keyword 綁定
         TODO 5：監聽 @submit
         TODO 9：用 v-model:dept 綁定，傳入 :depts -->

    <!-- TODO 6：下面的 courses 改成 results，筆數也一起改 -->
    <p class="hint">共 {{ courses.length }} 筆</p>
    <ul class="list">
      <li v-for="c in courses" :key="c.sn">
        <span>{{ c.name }}</span>
        <span class="list__meta"
          >{{ c.teacher }}｜{{ c.dept }}｜{{ c.credit }} 學分</span
        >
      </li>
    </ul>
  </main>
</template>
