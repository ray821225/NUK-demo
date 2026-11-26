import { createRouter, createWebHistory } from "vue-router";
import Model from "./examples/ModelPage.vue";
import TodoPage from "./examples/TodoPage.vue";
import TodoSingleFile from "./examples/TodoSingleFile.vue";
import CreditsCountPage from "./examples/CreditsCountPage.vue";

/** 每個網址對應一個範例頁；App.vue 的 <RouterView> 依目前網址顯示對應的頁面。 */
export const router = createRouter({
  history: createWebHistory(),
  routes: [
    { path: "/", component: TodoPage },
    { path: "/single", component: TodoSingleFile },
    { path: "/model", component: Model },
    { path: "/credit", component: CreditsCountPage },
  ],
});
