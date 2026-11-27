<script setup lang="ts">
// 提醒：要讓父元件寫 v-model:keyword，就是「收 keyword ＋ 發 update:keyword」
// TODO 1：defineProps 收 keyword（string）；defineEmits 宣告 update:keyword（帶 string）
// TODO 4：emits 再多宣告一個 submit
// TODO 8：props 再多收 dept（string）、depts（string[]）；emits 再多宣告 update:dept（帶 string）
</script>

<template>
  <div class="mini-search">
    <!-- TODO 2：顯示 keyword；輸入時 emit update:keyword
         TODO 4：按 Enter 時 emit submit -->
    <input class="mini-search__input" placeholder="輸入課名或老師" />
    <!-- TODO 8：顯示 dept；改選時 emit update:dept；用 v-for 列出 depts -->
    <select class="mini-search__select">
      <option value="">全部系所</option>
    </select>
    <!-- TODO 4：按下時 emit submit -->
    <button type="button">查詢</button>
  </div>
</template>
