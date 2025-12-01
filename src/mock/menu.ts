import { MockMethod } from 'vite-plugin-mock'

export default [
  {
    url: '/api/menu',
    method: 'get',
    response: () => {
      return {
        code: 200,
        message: '获取菜单成功',
        data: [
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
      }
    }
  }
] as MockMethod[]
