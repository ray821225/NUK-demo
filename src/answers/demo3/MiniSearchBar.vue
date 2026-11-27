<script setup lang="ts">
// 兩個具名 v-model：keyword 與 dept 各自收一個 prop、發一個 update:xxx 事件，
// 父元件就能同時寫 v-model:keyword 和 v-model:dept
defineProps<{ keyword: string; dept: string; depts: string[] }>();
const emit = defineEmits<{
  (e: "update:keyword", value: string): void;
  (e: "update:dept", value: string): void;
  (e: "submit"): void;
}>();
</script>

<template>
  <div class="mini-search">
    <input
      class="mini-search__input"
      :value="keyword"
      placeholder="輸入課名或老師"
      @input="
        emit('update:keyword', ($event.target as HTMLInputElement).value)
      "
      @keydown.enter.prevent="emit('submit')"
    />
    <select
      class="mini-search__select"
      :value="dept"
      @change="emit('update:dept', ($event.target as HTMLSelectElement).value)"
    >
      <option value="">全部系所</option>
      <option v-for="d in depts" :key="d" :value="d">{{ d }}</option>
    </select>
    <button type="button" @click="emit('submit')">查詢</button>
  </div>
</template>
