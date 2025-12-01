<template>
  <div class="about">
    <h1>About Page</h1>
    <el-card>
      <template #header>
        <div class="card-header">
          <span>关于我们</span>
        </div>
      </template>
      <div class="card-content">
        <p>这是一个使用Vue 3全家桶搭建的前端项目示例。</p>
        <p>技术栈：</p>
        <el-tag type="primary">Vue 3</el-tag>
        <el-tag type="success">TypeScript</el-tag>
        <el-tag type="warning">Vue Router 4</el-tag>
        <el-tag type="danger">Pinia 2</el-tag>
        <el-tag type="info">Element Plus</el-tag>
        <el-tag type="info">Axios</el-tag>
      </div>
    </el-card>
  </div>
</template>

<script setup lang="ts">
// AboutView component
</script>

<style scoped>
.about {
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

p {
  margin: 10px 0;
}

.el-tag {
  margin: 5px;
}
</style>
