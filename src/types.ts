/** 一筆待辦。父元件 App.vue 與子元件 TodoItem.vue 共用同一個型別。 */
export interface Todo {
  id: number
  text: string
  done: boolean
}
