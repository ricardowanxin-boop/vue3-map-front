<template>
  <div class="home">
    <h1>Welcome to Vue 3 + TypeScript + Vite</h1>
    <el-card>
      <template #header>
        <div class="card-header">
          <span>Vue全家桶示例</span>
        </div>
      </template>
      <div class="card-content">
        <p>这是一个使用最新Vue全家桶搭建的前端项目</p>
        <ul>
          <li>Vue 3</li>
          <li>TypeScript</li>
          <li>Vue Router 4</li>
          <li>Pinia 2</li>
          <li>Element Plus</li>
          <li>Axios</li>
        </ul>
        <el-button type="primary" @click="incrementCount">点击计数</el-button>
        <p class="count">当前计数: {{ count }}</p>
      </div>
    </el-card>
  </div>
</template>

<script setup lang="ts">
import { ref } from 'vue'

const count = ref(0)

const incrementCount = () => {
  count.value++
}
</script>

<style scoped>
.home {
  max-width: 1200px;
  margin: 0 auto;
  padding: 20px;
}

.card-header {
  display: flex;
  justify-content: space-between;
  align-items: center;
}

.card-content {
  padding: 20px 0;
}

ul {
  list-style: disc;
  padding-left: 20px;
  margin: 15px 0;
}

li {
  margin: 5px 0;
}

.count {
  margin-top: 20px;
  font-size: 18px;
  font-weight: bold;
}
</style>
