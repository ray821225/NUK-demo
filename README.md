# NUK Vue 範例

前端教育訓練《第二天：Vue.js 與 SCSS 前端基礎》的完整範例：Vue 3 ＋ TypeScript ＋ Vite ＋ Vue Router。每個範例是一頁，`npm run dev` 後用上方的選單切換：

| 網址         | 選單               | 檔案                                                                                                  | 對應投影片                                                                                                                                                      |
| ------------ | ------------------ | ----------------------------------------------------------------------------------------------------- | --------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| `/`          | 待辦清單（元件版） | `src/examples/TodoPage.vue`（父）、`src/components/TodoForm.vue`、`src/components/TodoItem.vue`（子） | 單元 2「完整範例：拆成元件」三頁                                                                                                                                |
| `/single`    | 待辦清單（單檔版） | `src/examples/TodoSingleFile.vue`                                                                     | 單元 1「完整範例：待辦清單」兩頁（逐行相同）                                                                                                                    |
| `/model`     | v-model 表單       | `src/examples/ModelPage.vue`                                                                          | 單元 1「表單：v-model 雙向綁定」                                                                                                                                |
| `/lifecycle` | 生命週期           | `src/examples/LifecyclePage.vue`                                                                      | 單元 2「生命週期」：開 F12 Console，按「改文字」再切到別頁，看 setup → onMounted →（onUpdated）→ onBeforeUnmount → onUnmounted 的順序，以及各階段拿不拿得到 DOM |

兩個待辦清單的畫面和操作完全相同，差別只在程式怎麼拆。

## 實作題

每一題都有「題目」與「參考答案」兩個版本，都在選單第二列：「實作」是題目，可以直接執行，學員依檔案裡的 `TODO` 補完；「範例」是參考答案，寫完後切過去比對畫面與操作，再打開 `src/answers/` 對照程式碼。

| 題目       | 題目（選單「實作」，網址 `/practice/N`）                                      | 參考答案（選單「範例」，網址 `/answers/N`） | 對應投影片                                                               |
| ---------- | ----------------------------------------------------------------------------- | ------------------------------------------- | ------------------------------------------------------------------------ |
| 1 學分小計 | `src/practice/demo1/CreditsCountPage.vue`                                     | `src/answers/demo1/CreditsCountPage.vue`    | 單元 1「實作 1」                                                         |
| 2 課程卡片 | `src/practice/demo2/`：`CourseCardPage.vue`（父）、`MiniCourseCard.vue`（子） | `src/answers/demo2/` 同名兩個檔案           | 單元 2「實作 2」：props ＋ emit、BEM class                               |
| 3 搜尋列   | `src/practice/demo3/`：`SearchBarPage.vue`（父）、`MiniSearchBar.vue`（子）   | `src/answers/demo3/` 同名兩個檔案           | 單元 2「實作 3」：兩個具名 v-model；關鍵字按查詢才篩選，系所選了立刻篩選 |

實作 2、3 的 `TODO` 依建議的撰寫順序編號：一次做完一個看得到的功能（例如實作 2 依序是「列出卡片 → 按鈕加入／移出 → 標示已選」），需要時才回頭替子元件補 props 或事件，所以同一個 TODO 可能分散在父、子兩個檔案，也會有後面的 TODO 回到前面改過的地方。

## 啟動

```bash
npm install
npm run dev     # 開發伺服器，預設 http://localhost:5173，存檔後畫面自動更新
npm run build   # 先做 TypeScript 型別檢查（vue-tsc），再打包到 dist/
```

## 檔案結構

```
src/
├─ main.ts                    建立 Vue app、裝上 router，掛到 index.html 的 #app
├─ router.ts                  網址 → 頁面的對照表
├─ App.vue                    外框：上方選單（RouterLink）＋ 目前頁面（RouterView）
├─ types.ts                   共用型別：Todo、MiniCourse（實作 2）、SearchCourse（實作 3）
├─ examples/                  每個範例一頁，由 router 切換
│  ├─ TodoPage.vue            父元件：擁有 todos，負責新增、切換完成、刪除
│  ├─ TodoSingleFile.vue      單元 1 版本，拆元件前的樣子
│  ├─ ModelPage.vue           v-model 綁定 input、textarea、select、checkbox
│  └─ LifecyclePage.vue       生命週期：各階段用 console.log 印出，onMounted 掛計時器、onBeforeUnmount 拆掉
├─ components/
│  ├─ TodoForm.vue            子元件：輸入列（元件上的 v-model）
│  └─ TodoItem.vue            子元件：一筆待辦（props ＋ emit）
├─ practice/                  實作題「題目」：可執行的骨架，依 TODO 補完
│  ├─ demo1/                  實作 1：CreditsCountPage.vue
│  ├─ demo2/                  實作 2：CourseCardPage.vue（父）、MiniCourseCard.vue（子）
│  └─ demo3/                  實作 3：SearchBarPage.vue（父）、MiniSearchBar.vue（子）
├─ answers/                   實作題「參考答案」（選單上叫「範例」），檔名與 practice/ 一一對應
│  ├─ demo1/
│  ├─ demo2/
│  └─ demo3/
├─ style.css                  全域樣式
└─ intro/                     Git 練習用（見下方）
```

## 用到的語法

單元 1（`TodoSingleFile.vue`）：

| 語法                        | 位置                               |
| --------------------------- | ---------------------------------- |
| `ref`、`computed`           | `todos`、`newText`；`remaining`    |
| `{{ }}`                     | 待辦文字、「還有 N 項未完成」      |
| `v-model`                   | 輸入框（文字）、每筆待辦（勾選框） |
| `@submit.prevent`、`@click` | 新增、刪除                         |
| `v-for` ＋ `:key`           | 待辦清單，以 `id` 當 key           |
| `:class`                    | 已完成的項目加上 `done` 樣式       |
| `v-if`                      | 清單是空的時顯示「目前沒有項目」   |

單元 2（拆成元件後）：

| 語法                   | 位置                                                                                     |
| ---------------------- | ---------------------------------------------------------------------------------------- |
| `defineProps`          | `TodoItem` 收 `todo`；`TodoForm` 收 `modelValue`                                         |
| `defineEmits`          | `TodoItem` 發 `toggle`、`remove`；`TodoForm` 發 `update:modelValue`、`add`               |
| 父元件傳 props、接事件 | `TodoPage.vue`：`:todo="t"`、`@toggle="toggleTodo"`、`@remove="removeTodo"`              |
| 元件上的 `v-model`     | `TodoPage.vue`：`<TodoForm v-model="newText">`                                           |
| props 唯讀             | `TodoItem` 不用 `v-model="todo.done"`，改成 `:checked` ＋ `emit('toggle')`，由父元件修改 |

## 延伸練習

1～3 題在元件版（`src/examples/TodoPage.vue` 與 `src/components/`）上做：

1. 把頁尾拆成 `TodoFooter.vue`，用 props 傳入剩餘數量。
2. 在 `TodoFooter` 加一個「清除已完成」按鈕：按下時 emit `clear`，由 `TodoPage.vue` 刪除已完成的項目；沒有已完成的項目時用 `:disabled` 讓它不能按。
3. 在清單上方加一個 `TodoFilter.vue`，提供「全部／未完成／已完成」三個按鈕，用 `computed` 算出要顯示的項目，用元件上的 `v-model` 綁定目前的篩選條件，選中的那個用 `:class` 標示。
4. 新增一個範例頁：在 `src/examples/` 建立頁面，到 `router.ts` 加一條路由，再到 `App.vue` 的選單加一個 `RouterLink`。

## Git 練習

`src/intro/` 放每位學員的自我介紹（`名字.md`），用來練習 Git 的 commit、push、pull、revert 與合併衝突，和 Vue 範例互不影響。
