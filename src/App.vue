<script setup lang="ts">
import { RouterLink, RouterView } from "vue-router";
</script>

<template>
  <nav class="nav">
    <RouterLink to="/">待辦清單（元件版）</RouterLink>
    <RouterLink to="/single">待辦清單（單檔版）</RouterLink>
    <RouterLink to="/model">v-model 表單</RouterLink>
    <RouterLink to="/lifecycle">生命週期</RouterLink>
  </nav>
  <nav class="nav nav--practice">
    <span class="nav__label">測驗</span>
    <RouterLink to="/practice/1">1 學分小計</RouterLink>
    <RouterLink to="/practice/2">2 課程卡片</RouterLink>
    <RouterLink to="/practice/3">3 搜尋列</RouterLink>
    <span class="nav__label">範例</span>
    <RouterLink to="/answers/1">1 學分小計</RouterLink>
    <RouterLink to="/answers/2">2 課程卡片</RouterLink>
    <RouterLink to="/answers/3">3 搜尋列</RouterLink>
  </nav>
  <RouterView />
</template>
