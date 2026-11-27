<script setup lang="ts">
import type { Chip } from "../types";

// 具名 v-model：收 keyword、發 update:keyword，父元件就能寫 v-model:keyword
defineProps<{ keyword: string; chips: Chip[] }>();
const emit = defineEmits<{
  (e: "update:keyword", value: string): void;
  (e: "submit"): void;
  (e: "remove-chip", key: string): void;
}>();
</script>

<template>
  <div class="mini-search">
    <div class="mini-search__bar">
      <input
        class="mini-search__input"
        :value="keyword"
        placeholder="輸入課名或老師"
        @input="
          emit('update:keyword', ($event.target as HTMLInputElement).value)
        "
        @keydown.enter.prevent="emit('submit')"
      />
      <button type="button" @click="emit('submit')">查詢</button>
    </div>
    <div v-if="chips.length" class="mini-search__chips">
      <span v-for="c in chips" :key="c.key" class="mini-search__chip">
        {{ c.text }}
        <!-- 子元件只說「要移除哪個 key」，真正修改 chips 的是頁面 -->
        <button type="button" @click="emit('remove-chip', c.key)">✕</button>
      </span>
    </div>
  </div>
</template>
