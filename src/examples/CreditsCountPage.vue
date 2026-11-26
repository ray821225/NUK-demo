<script setup lang="ts">

const courses = ([
  { sn: 1, name: "程式設計", credit: 3, checked: false },
  { sn: 2, name: "微積分", credit: 3, checked: false },
  { sn: 3, name: "體育", credit: 0, checked: false },
  { sn: 4, name: "專題研究", credit: 2, checked: false },
]);


</script>

<template>
  <ul>
    <li>
      <label>
        <input  type="checkbox" />
        </label
      >
    </li>
  </ul>
  <p>已選X學分</p>
  <p class="credit-warning">已超過 5 學分</p>
  <button type="button" ">全部取消</button>
</template>

<style></style>
