<template>
  <div class="login-container">
    <el-card class="login-card">
      <template #header>
        <div class="login-title">
          <h2>飞行员画像系统</h2>
          <p>欢迎登录</p>
        </div>
      </template>
      <el-form
        ref="loginFormRef"
        :model="loginForm"
        :rules="loginRules"
        label-position="left"
        label-width="80px"
        class="login-form"
      >
        <el-form-item label="用户名" prop="username">
          <el-input
            v-model="loginForm.username"
            placeholder="请输入用户名"
            prefix-icon="User"
            clearable
          />
        </el-form-item>
        <el-form-item label="密码" prop="password">
          <el-input
            v-model="loginForm.password"
            type="password"
            placeholder="请输入密码"
            prefix-icon="Lock"
            show-password
            clearable
          />
        </el-form-item>
        <el-form-item>
          <el-button
            type="primary"
            :loading="loading"
            @click="handleLogin"
            class="login-button"
          >
            登录
          </el-button>
        </el-form-item>
      </el-form>
    </el-card>
  </div>
</template>

<script setup lang="ts">
import { ref, reactive } from 'vue'
import { useRouter } from 'vue-router'
import { ElMessage } from 'element-plus'
import type { FormInstance, FormRules } from 'element-plus'

const router = useRouter()
const loginFormRef = ref<FormInstance>()
const loading = ref(false)

const loginForm = reactive({
  username: '',
  password: ''
})

const loginRules = reactive<FormRules>({
  username: [
    { required: true, message: '请输入用户名', trigger: 'blur' },
    { min: 3, max: 20, message: '用户名长度在 3 到 20 个字符', trigger: 'blur' }
  ],
  password: [
    { required: true, message: '请输入密码', trigger: 'blur' },
    { min: 6, max: 20, message: '密码长度在 6 到 20 个字符', trigger: 'blur' }
  ]
})

const handleLogin = async () => {
  if (!loginFormRef.value) return
  
  try {
      await loginFormRef.value.validate()
      loading.value = true

      // 使用延时模拟网络请求
      return new Promise<void>((resolve) => {
        setTimeout(() => {
          // 模拟登录成功
          localStorage.setItem('token', 'admin-token')
          localStorage.setItem('userInfo', JSON.stringify({ 
            id: 1, 
            username: loginForm.username, 
            name: '管理员',
            avatar: '',
            role: 'admin'
          }))

          ElMessage.success('登录成功')
          router.push('/dashboard')
          loading.value = false
          resolve()
        }, 1000)
      })
  } catch (error: any) {
    ElMessage.error('登录失败，请稍后重试')
    console.error('登录错误:', error)
    loading.value = false
  }
}
</script>

<style scoped>
.login-container {
  position: fixed;
  top: 0;
  left: 0;
  width: 100vw;
  height: 100vh;
  display: flex;
  justify-content: center;
  align-items: center;
  background: linear-gradient(135deg, #667eea 0%, #764ba2 100%);
  padding: 20px;
  z-index: 999;
  overflow: hidden;
}

/* 使用/deep/选择器来覆盖全局样式，确保在登录页面时完全覆盖 */
:global(html), :global(body) {
  margin: 0;
  padding: 0;
  overflow: hidden;
}

:global(#app) {
  margin: 0;
  padding: 0;
}

.login-card {
  width: 100%;
  max-width: 400px;
  box-shadow: 0 10px 30px rgba(0, 0, 0, 0.2);
  border-radius: 10px;
  overflow: hidden;
}

.login-title {
  text-align: center;
  padding: 20px 0;
}

.login-title h2 {
  margin: 0 0 10px 0;
  font-size: 24px;
  color: #333;
}

.login-title p {
  margin: 0;
  font-size: 14px;
  color: #666;
}

.login-form {
  padding: 0 30px 30px 30px;
}

.login-button {
  width: 100%;
  height: 40px;
  font-size: 16px;
}
</style>
