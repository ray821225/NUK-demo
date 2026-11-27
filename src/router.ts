import { createRouter, createWebHistory } from "vue-router";
import Model from "./examples/ModelPage.vue";
import TodoPage from "./examples/TodoPage.vue";
import TodoSingleFile from "./examples/TodoSingleFile.vue";
import LifecyclePage from "./examples/LifecyclePage.vue";
// 實作題的題目（給學員寫）；參考答案在 answers/，只供看程式碼，不掛路由
import Practice1 from "./practice/demo1/CreditsCountPage.vue";
import Practice2 from "./practice/demo2/CourseCardPage.vue";
import Practice3 from "./practice/demo3/SearchBarPage.vue";

/** 每個網址對應一個範例頁；App.vue 的 <RouterView> 依目前網址顯示對應的頁面。 */
export const router = createRouter({
  history: createWebHistory(),
  routes: [
    { path: "/", component: TodoPage },
    { path: "/single", component: TodoSingleFile },
    { path: "/model", component: Model },
    { path: "/lifecycle", component: LifecyclePage },
    { path: "/practice/1", component: Practice1 },
    { path: "/practice/2", component: Practice2 },
    { path: "/practice/3", component: Practice3 },
  ],
});
