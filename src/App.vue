<script setup lang="ts">
import { RouterLink, RouterView } from "vue-router";
</script>

<template>
  <nav class="nav">
    <RouterLink to="/">待辦清單（元件版）</RouterLink>
    <RouterLink to="/single">待辦清單（單檔版）</RouterLink>
    <RouterLink to="/model">v-model 表單</RouterLink>
    <RouterLink to="/credit">學分統計</RouterLink>
  </nav>
  <RouterView />
</template>
