import { defineStore } from 'pinia'

export interface UserInfo {
  id: number
  username: string
  name: string
  avatar: string
  role: string
  permissions?: string[]
}

// 写死的用户Mock数据
const mockUserInfo: UserInfo = {
  id: 1,
  username: 'admin',
  name: '管理员',
  avatar: '',
  role: 'admin',
  permissions: ['*']
}

// 写死的登录响应
const mockLoginResponse = {
  code: 200,
  message: '登录成功',
  data: {
    token: 'admin-token',
    userInfo: mockUserInfo
  }
}

export const useUserStore = defineStore('user', {
  state: () => ({
    token: localStorage.getItem('token') || '',
    userInfo: JSON.parse(localStorage.getItem('userInfo') || 'null') as UserInfo | null,
    isLoggedIn: !!localStorage.getItem('token'),
    loading: false
  }),
  getters: {
    hasToken: (state) => !!state.token,
    getUsername: (state) => state.userInfo?.name || state.userInfo?.username || '',
    getRole: (state) => state.userInfo?.role || ''
  },
  actions: {
    // 登录
    async login(username: string, password: string) {
      this.loading = true
      try {
        // 使用延时模拟网络请求
        return new Promise((resolve, reject) => {
          setTimeout(() => {
            // 模拟登录逻辑，只有admin/123456能登录成功
            if (username === 'admin' && password === '123456') {
              this.token = mockLoginResponse.data.token
              this.userInfo = mockLoginResponse.data.userInfo
              this.isLoggedIn = true
              
              // 保存到localStorage
              localStorage.setItem('token', this.token)
              localStorage.setItem('userInfo', JSON.stringify(this.userInfo))
              
              resolve(mockLoginResponse)
            } else {
              reject(new Error('用户名或密码错误'))
            }
            this.loading = false
          }, 1000)
        })
      } catch (error) {
        console.error('登录失败:', error)
        this.loading = false
        throw error
      }
    },
    // 退出登录
    async logout() {
      try {
        // 使用延时模拟网络请求
        return new Promise<void>((resolve) => {
          setTimeout(() => {
            // 清除状态
            this.token = ''
            this.userInfo = null
            this.isLoggedIn = false
            
            // 清除localStorage
            localStorage.removeItem('token')
            localStorage.removeItem('userInfo')
            
            resolve()
          }, 500)
        })
      } catch (error) {
        console.error('退出登录失败:', error)
        // 即使失败也清除状态
        this.token = ''
        this.userInfo = null
        this.isLoggedIn = false
        localStorage.removeItem('token')
        localStorage.removeItem('userInfo')
      }
    },
    // 获取用户信息
    async getUserInfo() {
      if (!this.token) return
      
      try {
        // 使用延时模拟网络请求
        return new Promise<void>((resolve) => {
          setTimeout(() => {
            this.userInfo = mockUserInfo
            localStorage.setItem('userInfo', JSON.stringify(this.userInfo))
            resolve()
          }, 500)
        })
      } catch (error) {
        console.error('获取用户信息失败:', error)
        // 如果获取失败，清除登录状态
        this.logout()
      }
    },
    // 刷新token
    refreshToken(newToken: string) {
      this.token = newToken
      localStorage.setItem('token', newToken)
    }
  }
})
