<script setup lang="ts">
import type { MiniCourse } from "../../types";

// 卡片只負責顯示與通知：收 props、發事件，不自己改資料
defineProps<{ course: MiniCourse; inPlan: boolean }>();
const emit = defineEmits<{ (e: "toggle", sn: number): void }>();
</script>

<template>
  <div class="mini-card" :class="{ 'mini-card--in-plan': inPlan }">
    <h3 class="mini-card__name">{{ course.name }}</h3>
    <p class="mini-card__meta">
      {{ course.teacher }}｜{{ course.credit }} 學分
    </p>
    <button
      class="mini-card__btn"
      type="button"
      @click="emit('toggle', course.sn)"
    >
      {{ inPlan ? "移出課表" : "加入課表" }}
    </button>
  </div>
</template>
