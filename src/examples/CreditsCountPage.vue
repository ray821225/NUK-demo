<script setup lang="ts">

//demo1

const courses = ([
  { sn: 1, name: "程式設計", credit: 3, checked: false },
  { sn: 2, name: "微積分", credit: 3, checked: false },
  { sn: 3, name: "體育", credit: 0, checked: false },
  { sn: 4, name: "專題研究", credit: 2, checked: false },
]);


</script>

<template>
  <main class="app credit-demo">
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
  </main>
</template>

<style scoped>
.credit-demo ul {
  list-style: none;
  margin: 0 0 16px;
  padding: 0;
}
.credit-demo li {
  padding: 10px 4px;
  border-bottom: 1px solid #f0f0f0;
}
.credit-demo label {
  display: flex;
  align-items: center;
  gap: 8px;
  cursor: pointer;
}
.credit-demo p {
  margin: 0 0 8px;
  font-size: 16px;
}
.credit-warning {
  padding: 8px 12px;
  border-radius: 6px;
  background: #fef2f2;
  color: #ef4444;
}
</style>
