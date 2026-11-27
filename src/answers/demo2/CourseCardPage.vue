<script setup lang="ts">
import { ref } from "vue";
import MiniCourseCard from "./MiniCourseCard.vue";
import type { MiniCourse } from "../../types";

// 課程資料不會變，用一般陣列就好；會變的 planSns 才需要 ref
const courses: MiniCourse[] = [
  { sn: 1, name: "程式設計", teacher: "王老師", credit: 3 },
  { sn: 2, name: "微積分", teacher: "李老師", credit: 3 },
];
const planSns = ref<number[]>([]); // 已加入課表的課號：資料只放在頁面

// 卡片 emit('toggle', sn) 後由頁面決定：在課表裡就移除，不在就加入
function toggle(sn: number) {
  planSns.value = planSns.value.includes(sn)
    ? planSns.value.filter((x) => x !== sn)
    : [...planSns.value, sn];
}
</script>

<template>
  <main class="app">
    <h1>實作 2：課程卡片</h1>
    <div class="mini-list">
      <MiniCourseCard
        v-for="c in courses"
        :key="c.sn"
        :course="c"
        :in-plan="planSns.includes(c.sn)"
        @toggle="toggle"
      />
    </div>
    <footer>
      已加入課表：{{ planSns.length ? planSns.join("、") : "無" }}
    </footer>
  </main>
</template>
