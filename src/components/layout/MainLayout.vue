<template>
  <el-container class="main-container">
    <!-- 左侧菜单 -->
    <el-aside
      :width="collapsed ? '64px' : '200px'"
      class="aside-container"
      :class="{ 'collapsed': collapsed }"
    >
      <div class="logo-container">
        <img src="/vite.svg" alt="Logo" class="logo" />
        <span v-if="!collapsed" class="logo-text">飞行员画像系统</span>
      </div>
      
      <!-- 菜单 -->
      <el-menu
        :default-active="activeMenu"
        :collapse="collapsed"
        class="main-menu"
        router
        :unique-opened="true"
        @select="handleMenuSelect"
        @open="handleMenuOpen"
        @close="handleMenuClose"
      >
        <template v-for="menu in menus" :key="menu.id">
          <!-- 有子菜单 -->
          <el-sub-menu v-if="menu.children && menu.children.length > 0" :index="menu.path">
            <template #title>
              <el-icon>
                <component :is="getIconComponent(menu.icon)" />
              </el-icon>
              <span>{{ menu.name }}</span>
            </template>
            <template v-for="subMenu in menu.children" :key="subMenu.id">
              <el-menu-item :index="subMenu.path">
                <el-icon>
                  <component :is="getIconComponent(subMenu.icon)" />
                </el-icon>
                <span>{{ subMenu.name }}</span>
              </el-menu-item>
            </template>
          </el-sub-menu>
          <!-- 无子菜单 -->
          <el-menu-item v-else :index="menu.path">
            <el-icon>
              <component :is="getIconComponent(menu.icon)" />
            </el-icon>
            <span>{{ menu.name }}</span>
          </el-menu-item>
        </template>
      </el-menu>
    </el-aside>
    
    <el-container>
      <!-- 顶部导航 -->
      <el-header class="header-container">
        <div class="header-left">
          <el-button
            type="text"
            class="menu-toggle-btn"
            @click="toggleCollapse"
          >
            <el-icon>
              <component :is="collapsed ? 'Menu' : 'Close'" />
            </el-icon>
          </el-button>
          
          <!-- 面包屑 -->
          <el-breadcrumb separator="/" class="breadcrumb">
            <el-breadcrumb-item :to="{ path: '/' }">首页</el-breadcrumb-item>
            <el-breadcrumb-item v-for="(item, index) in breadcrumbs" :key="index">
              {{ item.name }}
            </el-breadcrumb-item>
          </el-breadcrumb>
        </div>
        
        <div class="header-right">
          <!-- 搜索框 -->
          <el-input
            v-model="searchQuery"
            placeholder="搜索"
            prefix-icon="Search"
            class="search-input"
            clearable
          />
          
          <!-- 通知 -->
          <el-dropdown trigger="click" class="header-item">
            <el-button type="text">
              <el-icon><Bell /></el-icon>
              <el-badge :value="3" class="notification-badge" />
            </el-button>
            <template #dropdown>
              <el-dropdown-menu>
                <el-dropdown-item disabled>通知</el-dropdown-item>
                <el-dropdown-item>您有3条新消息</el-dropdown-item>
                <el-dropdown-item>系统更新提醒</el-dropdown-item>
              </el-dropdown-menu>
            </template>
          </el-dropdown>
          
          <!-- 用户信息 -->
          <el-dropdown trigger="click" class="header-item">
            <div class="user-info">
              <el-avatar :size="32" class="user-avatar">
                {{ userInfo?.name?.charAt(0) || 'A' }}
              </el-avatar>
              <span v-if="!collapsed" class="user-name">{{ userInfo?.name || '管理员' }}</span>
              <el-icon class="user-arrow"><ArrowDown /></el-icon>
            </div>
            <template #dropdown>
              <el-dropdown-menu>
                <el-dropdown-item @click="handleUserInfo">
                  <el-icon><User /></el-icon>
                  个人中心
                </el-dropdown-item>
                <el-dropdown-item @click="handleSettings">
                  <el-icon><Setting /></el-icon>
                  系统设置
                </el-dropdown-item>
                <el-dropdown-item divided @click="handleLogout">
                  <el-icon><SwitchButton /></el-icon>
                  退出登录
                </el-dropdown-item>
              </el-dropdown-menu>
            </template>
          </el-dropdown>
        </div>
      </el-header>
      
      <!-- 主内容区 -->
      <el-main class="main-content">
        <router-view />
      </el-main>
    </el-container>
  </el-container>
</template>

<script setup lang="ts">
import { ref, computed, onMounted, watch } from 'vue'
import { useRoute, useRouter } from 'vue-router'
import { ElMessage } from 'element-plus'
import { useMenuStore } from '../../stores/menu'
import { useUserStore } from '../../stores/user'
import * as Icons from '@element-plus/icons-vue'

const route = useRoute()
const router = useRouter()
const menuStore = useMenuStore()
const userStore = useUserStore()

// 响应式数据
const searchQuery = ref('')
const breadcrumbs = ref<Array<{ name: string; path: string }>>([])

// 从store获取状态
const menus = computed(() => menuStore.menus)
const activeMenu = computed(() => menuStore.activeMenu)
const collapsed = computed({
  get: () => menuStore.collapsed,
  set: (value) => menuStore.collapsed = value
})
const userInfo = computed(() => userStore.userInfo)

// 菜单图标映射
const getIconComponent = (iconName: string) => {
  return Icons[iconName as keyof typeof Icons] || Icons.Menu
}

// 菜单选择事件
const handleMenuSelect = (key: string) => {
  menuStore.setActiveMenu(key)
  updateBreadcrumbs(key)
}

// 菜单展开事件
const handleMenuOpen = (key: string) => {
  menuStore.setActiveMenu(key)
}

// 菜单关闭事件
const handleMenuClose = () => {
  // 菜单关闭时的处理
}

// 切换菜单折叠状态
const toggleCollapse = () => {
  collapsed.value = !collapsed.value
}

// 更新面包屑
const updateBreadcrumbs = (path: string) => {
  const breadcrumbList: Array<{ name: string; path: string }> = []
  const pathSegments = path.split('/').filter(Boolean)
  
  // 简单实现，根据路径更新面包屑
  if (pathSegments.length > 0) {
    pathSegments.forEach((segment, index) => {
      // 这里可以根据实际需求从菜单中查找对应的名称
      breadcrumbList.push({
        name: segment,
        path: `/${pathSegments.slice(0, index + 1).join('/')}`
      })
    })
  }
  
  breadcrumbs.value = breadcrumbList
}

// 处理用户信息
const handleUserInfo = () => {
  ElMessage.info('个人中心功能开发中')
}

// 处理系统设置
const handleSettings = () => {
  ElMessage.info('系统设置功能开发中')
}

// 处理退出登录
const handleLogout = async () => {
  try {
    await userStore.logout()
    router.push('/login')
    ElMessage.success('退出登录成功')
  } catch (error) {
    ElMessage.error('退出登录失败')
  }
}

// 监听路由变化
watch(
  () => route.path,
  (newPath) => {
    menuStore.setActiveMenu(newPath)
    updateBreadcrumbs(newPath)
  },
  { immediate: true }
)

// 初始化
onMounted(async () => {
  // 初始化菜单状态
  menuStore.initMenuState()
  // 获取菜单列表
  await menuStore.getMenusList()
  // 获取用户信息
  await userStore.getUserInfo()
  // 更新面包屑
  updateBreadcrumbs(route.path)
})
</script>

<style scoped>
 :deep(.el-menu){
  background-color: transparent !important;
}
.main-container {
  width: 100%;
  height: 100vh;
  overflow: hidden;
}

/* 左侧菜单 */
.aside-container {
  background-color: #001529;
  color: #fff;
  transition: width 0.3s ease;
  overflow: visible;
}

.aside-container.collapsed {
  /* 宽度由el-aside组件的:width属性控制，这里不再重复设置 */
}

.logo-container {
  display: flex;
  align-items: center;
  padding: 0 16px;
  height: 60px;
  border-bottom: 1px solid #1f2d3d;
}

.logo {
  width: 32px;
  height: 32px;
  margin-right: 8px;
}

.logo-text {
  font-size: 18px;
  font-weight: bold;
  color: #fff;
}

.main-menu {
  border-right: none;
  background-color: transparent;
  height: calc(100% - 60px);
  overflow-y: auto;
}

/* 确保子菜单有足够的内边距显示文字 */
.main-menu :deep(.el-menu--inline) {
  padding-left: 20px !important;
}

/* 确保子菜单项有足够的内边距 */
.main-menu :deep(.el-menu--inline .el-menu-item) {
  padding-left: 32px !important;
}

.main-menu :deep(.el-menu-item),
.main-menu :deep(.el-sub-menu__title) {
  color: #fff;
  height: 48px;
  line-height: 48px;
  font-size: 14px; /* 确保字体大小合适 */
}

/* 确保菜单文字可见 */
.main-menu :deep(.el-menu-item span),
.main-menu :deep(.el-sub-menu__title span) {
  display: inline-block !important;
  opacity: 1 !important;
  color: #fff !important;
  background-color: transparent !important;
}

.main-menu :deep(.el-menu-item:hover),
.main-menu :deep(.el-sub-menu__title:hover),
.main-menu :deep(.el-menu-item.is-active) {
  background-color: rgba(255, 255, 255, 0.1);
}

/* 右侧内容区 */
.header-container {
  display: flex;
  justify-content: space-between;
  align-items: center;
  padding: 0 20px;
  background-color: #fff;
  box-shadow: 0 2px 8px rgba(0, 0, 0, 0.1);
  height: 60px;
}

.header-left {
  display: flex;
  align-items: center;
}

.menu-toggle-btn {
  margin-right: 20px;
}

.breadcrumb {
  margin: 0;
}

.header-right {
  display: flex;
  align-items: center;
}

.search-input {
  width: 200px;
  margin-right: 20px;
}

.header-item {
  margin-left: 10px;
}

.notification-badge {
  position: absolute;
  top: 0;
  right: 0;
}

.user-info {
  display: flex;
  align-items: center;
  cursor: pointer;
}

.user-avatar {
  margin-right: 8px;
}

.user-name {
  margin-right: 4px;
}

.user-arrow {
  font-size: 12px;
}

/* 主内容区 */
.main-content {
  padding: 20px;
  background-color: #f5f7fa;
  overflow-y: auto;
}
</style>