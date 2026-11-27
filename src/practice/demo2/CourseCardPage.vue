<script setup lang="ts">
import { ref } from "vue";
import type { MiniCourse } from "../../types";
// TODO 3：import 同資料夾的 MiniCourseCard.vue

const courses: MiniCourse[] = [
  { sn: 1, name: "程式設計", teacher: "王老師", credit: 3 },
  { sn: 2, name: "微積分", teacher: "李老師", credit: 3 },
];
const planSns = ref<number[]>([]); // 已加入課表的課號：資料只放在頁面

// TODO 6：寫 toggle(sn)：sn 已在 planSns 裡就移除，不在就加入
</script>

<template>
  <main class="app">
    <h1>實作 2：課程卡片</h1>
    <div class="mini-list">
      <!-- TODO 4：用 v-for 列出 MiniCourseCard，傳入 :course
           TODO 6：監聽 @toggle
           TODO 7：傳入 :in-plan（這門課在不在 planSns 裡） -->
    </div>
    <footer>
      已加入課表：{{ planSns.length ? planSns.join("、") : "無" }}
    </footer>
  </main>
</template>
