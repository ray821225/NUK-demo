/** 一筆待辦。父元件 TodoPage.vue 與子元件 TodoItem.vue 共用同一個型別。 */
export interface Todo {
  id: number
  text: string
  done: boolean
}

/** 實作 2：一門課。CourseCardPage.vue 與 MiniCourseCard.vue 共用。 */
export interface MiniCourse {
  sn: number
  name: string
  teacher: string
  credit: number
}

/** 實作 3：一個查詢條件標籤。SearchBarPage.vue 與 MiniSearchBar.vue 共用。 */
export interface Chip {
  key: string
  text: string
}
