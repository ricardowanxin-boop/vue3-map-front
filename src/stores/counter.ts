import { defineStore } from 'pinia'

export const useCounterStore = defineStore('counter', {
  state: () => ({
    count: 0,
    name: 'Vue 3'
  }),
  getters: {
    doubleCount: (state) => state.count * 2,
    getCountWithName: (state) => `${state.name} Count: ${state.count}`
  },
  actions: {
    increment() {
      this.count++
    },
    decrement() {
      this.count--
    },
    incrementBy(amount: number) {
      this.count += amount
    }
  }
})
