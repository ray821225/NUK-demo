<script setup lang="ts">
import { RouterLink, RouterView } from "vue-router";
</script>

<template>
  <nav class="nav">
    <RouterLink to="/">待辦清單（元件版）</RouterLink>
    <RouterLink to="/single">待辦清單（單檔版）</RouterLink>
    <RouterLink to="/model">v-model 表單</RouterLink>
    <RouterLink to="/credit">學分統計</RouterLink>
    <RouterLink to="/lifecycle">生命週期</RouterLink>
    <RouterLink to="/practice-2">實作 2 課程卡片</RouterLink>
    <RouterLink to="/practice-3">實作 3 搜尋列</RouterLink>
  </nav>
  <RouterView />
</template>
