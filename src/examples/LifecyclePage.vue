<script setup lang="ts">
import { onBeforeUnmount, onMounted, onUnmounted, onUpdated, ref } from "vue";

const title = ref("Vue");
const titleEl = ref<HTMLElement | null>(null); // 綁到模板上的 <h1 ref="titleEl">
let timer = 0;

// script setup 裡直接寫的程式，就是 setup 階段：畫面還沒產生，所以 DOM 是 null
console.log("1. setup｜title =", title.value, "｜DOM =", titleEl.value);

onMounted(() => {
  console.log("2. onMounted｜DOM =", titleEl.value?.textContent); // 畫面已放進頁面，拿得到了
  timer = setInterval(() => console.log("   計時器還在跑…"), 2000); // 掛
});

// 了解即可：資料變了、畫面重畫完之後觸發（專案裡沒有用到）
onUpdated(() => {
  console.log("   onUpdated｜畫面已更新成", titleEl.value?.textContent);
});

onBeforeUnmount(() => {
  console.log("3. onBeforeUnmount｜DOM 還在 =", titleEl.value?.textContent);
  clearInterval(timer); // 拆：把這行註解掉，再來回切換頁面看看
});

onUnmounted(() => {
  console.log("4. onUnmounted｜DOM =", titleEl.value); // 畫面已移除，又變回 null
});
</script>

<template>
  <main class="app">
    <h1 ref="titleEl">{{ title }}</h1>
    <button type="button" @click="title = 'Vue 3'">改文字</button>
    <p class="hint">
      按 F12 打開 Console，按「改文字」，再用上方選單切到別頁，觀察印出的順序。
    </p>
  </main>
</template>
