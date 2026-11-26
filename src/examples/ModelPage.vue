<script setup lang="ts">
import { ref } from "vue";

// 1. <input> 文字輸入
const username = ref("");

// 2. <textarea> 多行文字
const bio = ref("");

// 3. <select> 下拉選單（單選）
const city = ref("kaohsiung");

// 4. checkbox（單一布林值 / 多選陣列）
const agreed = ref(false);
const hobbies = ref<string[]>([]);
</script>

<template>
  <main class="app form-demo">
    <h1>v-model 表單綁定</h1>

    <!-- 1. <input> -->
    <div>
      <label>姓名：</label>
      <input v-model.trim="username" type="text" placeholder="請輸入姓名" />
      <p>輸入值：{{ username }}</p>
    </div>

    <!-- 2. <textarea> -->
    <div>
      <label>自我介紹：</label>
      <textarea v-model="bio" rows="3" placeholder="請輸入簡介"></textarea>
      <p>內容：{{ bio }}</p>
    </div>

    <!-- 3. <select> -->
    <div>
      <label>居住城市：</label>
      <select v-model="city">
        <option disabled value="">請選擇</option>
        <option value="taipei">台北</option>
        <option value="kaohsiung">高雄</option>
        <option value="tainan">台南</option>
      </select>
      <p>已選城市：{{ city }}</p>
    </div>

    <!-- 4a. 單一 checkbox（綁定布林值） -->
    <div>
      <label>
        <input v-model="agreed" type="checkbox" />
        同意服務條款
      </label>
      <p>是否同意：{{ agreed }}</p>
    </div>

    <!-- 4b. 多個 checkbox（綁定陣列，依勾選順序存入 value） -->
    <div>
      <label>興趣：</label>
      <label
        ><input v-model="hobbies" type="checkbox" value="coding" /> 寫程式</label
      >
      <label
        ><input v-model="hobbies" type="checkbox" value="hiking" /> 爬山</label
      >
      <label
        ><input v-model="hobbies" type="checkbox" value="coffee" /> 喝咖啡</label
      >
      <p>已選興趣：{{ hobbies }}</p>
    </div>
  </main>
</template>
