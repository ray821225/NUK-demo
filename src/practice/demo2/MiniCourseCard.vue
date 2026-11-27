<script setup lang="ts">
import type { MiniCourse } from "../../types";
// 提醒：卡片只負責顯示與通知，不自己改資料
// TODO 1：defineProps 收 course（MiniCourse）
// TODO 5：defineEmits 宣告 toggle 事件，參數是課號 sn（number）
// TODO 8：props 再多收一個 inPlan（boolean）
</script>

<template>
  <!-- TODO 8：inPlan 為 true 時，加上 mini-card--in-plan 這個 class -->
  <div class="mini-card">
    <!-- TODO 2：把下面的文字換成 course 的課名、老師、學分 -->
    <h3 class="mini-card__name">課名</h3>
    <p class="mini-card__meta">老師｜? 學分</p>
    <!-- TODO 5：按下時 emit toggle 並帶上課號
         TODO 8：文字依 inPlan 顯示「加入課表」或「移出課表」 -->
    <button class="mini-card__btn" type="button">加入課表</button>
  </div>
</template>
