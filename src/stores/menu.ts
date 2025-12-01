import { defineStore } from 'pinia'

export interface MenuItem {
  id: number
  name: string
  path: string
  icon: string
  children?: MenuItem[]
}

// 写死的菜单Mock数据
const mockMenus: MenuItem[] = [
  {
    id: 1,
    name: '数据管理',
    path: '/data',
    icon: 'DataAnalysis',
    children: [
      {
        id: 11,
        name: '识别历史',
        path: '/data/recognition-history',
        icon: 'Time'
      },
      {
        id: 12,
        name: '参考列表',
        path: '/data/reference-list',
        icon: 'List'
      },
      {
        id: 13,
        name: '质量报告',
        path: '/data/quality-report',
        icon: 'Document'
      },
      {
        id: 14,
        name: '可视化参数',
        path: '/data/visualization-params',
        icon: 'Setting'
      },
      {
        id: 15,
        name: '健康仪表',
        path: '/data/health-meters',
        icon: 'Monitor'
      },
      {
        id: 16,
        name: '轨迹回放',
        path: '/data/trajectory-playback',
        icon: 'VideoPlay'
      }
    ]
  },
  {
    id: 2,
    name: '系统管理',
    path: '/system',
    icon: 'Setting',
    children: [
      {
        id: 21,
        name: '用户管理',
        path: '/system/user',
        icon: 'User'
      },
      {
        id: 22,
        name: '角色管理',
        path: '/system/role',
        icon: 'UserFilled'
      },
      {
        id: 23,
        name: '菜单管理',
        path: '/system/menu',
        icon: 'Menu'
      }
    ]
  },
  {
    id: 3,
    name: '设备管理',
    path: '/device',
    icon: 'Monitor',
    children: [
      {
        id: 31,
        name: '设备监控',
        path: '/device/monitoring',
        icon: 'Monitor'
      },
      {
        id: 32,
        name: '模型管理',
        path: '/device/model',
        icon: 'Box'
      }
    ]
  },
  {
    id: 4,
    name: 'SOP执行监控',
    path: '/sop',
    icon: 'Operation'
  },
  {
    id: 5,
    name: '训练管理',
    path: '/training',
    icon: 'Reading',
    children: [
      {
        id: 51,
        name: '训练课程',
        path: '/training/courses',
        icon: 'Notebook'
      },
      {
        id: 52,
        name: '训练画像',
        path: '/training/profile',
        icon: 'User'
      }
    ]
  }
]

export const useMenuStore = defineStore('menu', {
  state: () => ({
    menus: [] as MenuItem[],
    activeMenu: '',
    activeSubMenu: '',
    collapsed: false
  }),
  getters: {
    getMenus: (state) => state.menus,
    getActiveMenu: (state) => state.activeMenu,
    getActiveSubMenu: (state) => state.activeSubMenu,
    isCollapsed: (state) => state.collapsed
  },
  actions: {
    // 获取菜单列表
    async getMenusList() {
      // 使用延时模拟网络请求
      return new Promise<void>((resolve) => {
        setTimeout(() => {
          this.menus = mockMenus
          resolve()
        }, 500)
      })
    },
    // 设置当前激活菜单
    setActiveMenu(menuPath: string) {
      this.activeMenu = menuPath
      // 保存到localStorage，刷新页面后保持状态
      localStorage.setItem('activeMenu', menuPath)
    },
    // 设置当前激活子菜单
    setActiveSubMenu(subMenuPath: string) {
      this.activeSubMenu = subMenuPath
      localStorage.setItem('activeSubMenu', subMenuPath)
    },
    // 切换菜单折叠状态
    toggleCollapse() {
      this.collapsed = !this.collapsed
      localStorage.setItem('menuCollapsed', String(this.collapsed))
    },
    // 初始化菜单状态
    initMenuState() {
      // 从localStorage恢复状态
      const savedActiveMenu = localStorage.getItem('activeMenu')
      const savedActiveSubMenu = localStorage.getItem('activeSubMenu')
      const savedCollapsed = localStorage.getItem('menuCollapsed')
      
      if (savedActiveMenu) {
        this.activeMenu = savedActiveMenu
      }
      if (savedActiveSubMenu) {
        this.activeSubMenu = savedActiveSubMenu
      }
      if (savedCollapsed) {
        this.collapsed = savedCollapsed === 'true'
      }
    },
    // 重置菜单状态
    resetMenuState() {
      this.activeMenu = ''
      this.activeSubMenu = ''
      this.collapsed = false
      
      localStorage.removeItem('activeMenu')
      localStorage.removeItem('activeSubMenu')
      localStorage.removeItem('menuCollapsed')
    }
  }
})
