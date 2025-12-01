import { createRouter, createWebHistory } from 'vue-router'
import { useUserStore } from '../stores/user'

// 公共路由
const publicRoutes = [
  {
    path: '/login',
    name: 'login',
    component: () => import('../views/auth/LoginView.vue'),
    meta: { title: '登录' }
  },
  {
    path: '/404',
    name: '404',
    component: () => import('../views/404.vue'),
    meta: { title: '404' }
  }
]

// 私有路由（需要登录）
const privateRoutes = [
  {
    path: '/',
    name: 'dashboard',
    component: () => import('../components/layout/MainLayout.vue'),
    redirect: '/dashboard',
    meta: { title: '首页' },
    children: [
      {
        path: 'dashboard',
        name: 'dashboard-index',
        component: () => import('../views/dashboard/IndexView.vue'),
        meta: { title: '仪表盘' }
      },
      // 数据管理
      {
        path: 'data/recognition-history',
        name: 'recognition-history',
        component: () => import('../views/data/RecognitionHistoryView.vue'),
        meta: { title: '识别历史' }
      },
      {
        path: 'data/reference-list',
        name: 'reference-list',
        component: () => import('../views/data/ReferenceListView.vue'),
        meta: { title: '参考列表' }
      },
      {
        path: 'data/quality-report',
        name: 'quality-report',
        component: () => import('../views/data/QualityReportView.vue'),
        meta: { title: '质量报告' }
      },
      {
        path: 'data/visualization-params',
        name: 'visualization-params',
        component: () => import('../views/data/VisualizationParamsView.vue'),
        meta: { title: '可视化参数' }
      },
      {
        path: 'data/health-meters',
        name: 'health-meters',
        component: () => import('../views/data/HealthMetersView.vue'),
        meta: { title: '健康仪表' }
      },
      {
        path: 'data/trajectory-playback',
        name: 'trajectory-playback',
        component: () => import('../views/data/TrajectoryPlaybackView.vue'),
        meta: { title: '轨迹回放' }
      },
      // 系统管理
      {
        path: 'system/user',
        name: 'system-user',
        component: () => import('../views/system/UserView.vue'),
        meta: { title: '用户管理' }
      },
      {
        path: 'system/role',
        name: 'system-role',
        component: () => import('../views/system/RoleView.vue'),
        meta: { title: '角色管理' }
      },
      {
        path: 'system/menu',
        name: 'system-menu',
        component: () => import('../views/system/MenuView.vue'),
        meta: { title: '菜单管理' }
      },
      // 设备管理
      {
        path: 'device/monitoring',
        name: 'device-monitoring',
        component: () => import('../views/device/MonitoringView.vue'),
        meta: { title: '设备监控' }
      },
      {
        path: 'device/model',
        name: 'device-model',
        component: () => import('../views/device/ModelView.vue'),
        meta: { title: '模型管理' }
      },
      // SOP执行监控
      {
        path: 'sop',
        name: 'sop',
        component: () => import('../views/sop/IndexView.vue'),
        meta: { title: 'SOP执行监控' }
      },
      // 训练管理
      {
        path: 'training/courses',
        name: 'training-courses',
        component: () => import('../views/training/CoursesView.vue'),
        meta: { title: '训练课程' }
      },
      {
        path: 'training/profile',
        name: 'training-profile',
        component: () => import('../views/training/ProfileView.vue'),
        meta: { title: '训练画像' }
      }
    ]
  }
]

const router = createRouter({
  history: createWebHistory(import.meta.env.BASE_URL),
  routes: [...publicRoutes, ...privateRoutes]
})

// 路由守卫
router.beforeEach(async (to, _from, next) => {
  const userStore = useUserStore()
  const token = localStorage.getItem('token')
  
  // 设置页面标题
  document.title = `${to.meta.title || '飞行员画像系统'} - 飞行员画像系统`
  
  // 不需要登录的页面
  if (to.path === '/login' || to.path === '/404') {
    if (token) {
      // 已登录，跳转到首页
      next('/')
    } else {
      next()
    }
    return
  }
  
  // 需要登录的页面
  if (!token) {
    next('/login')
    return
  }
  
  // 已登录，检查用户信息是否存在
  if (!userStore.userInfo) {
    try {
      await userStore.getUserInfo()
      next()
    } catch (error) {
      // 获取用户信息失败，跳转到登录页
      next('/login')
    }
  } else {
    next()
  }
})

// 404路由
router.afterEach((to) => {
  if (to.matched.length === 0) {
    router.push('/404')
  }
})

export default router
