<script setup lang="ts">
// TODO 2：defineProps 收三個值：keyword（string）、dept（string）、depts（string[]）
// TODO 3：defineEmits 宣告三個事件：update:keyword、update:dept（都帶 string）、submit
// 提醒：要讓父元件寫 v-model:keyword，就是「收 keyword ＋ 發 update:keyword」
</script>

<template>
  <div class="mini-search">
    <!-- TODO 9：顯示 keyword；輸入時 emit update:keyword；按 Enter 時 emit submit -->
    <input class="mini-search__input" placeholder="輸入課名或老師" />
    <!-- TODO 10：顯示 dept；改選時 emit update:dept；用 v-for 列出 depts -->
    <select class="mini-search__select">
      <option value="">全部系所</option>
    </select>
    <!-- TODO 11：按下時 emit submit -->
    <button type="button">查詢</button>
  </div>
</template>
