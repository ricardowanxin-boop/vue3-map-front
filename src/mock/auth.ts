import { MockMethod } from 'vite-plugin-mock'

export default [
  {
    url: '/api/login',
    method: 'post',
    response: ({ body }: { body: { username: string; password: string } }) => {
      const { username, password } = body
      if (username === 'admin' && password === '123456') {
        return {
          code: 200,
          message: '登录成功',
          data: {
            token: 'admin-token',
            userInfo: {
              id: 1,
              username: 'admin',
              name: '管理员',
              avatar: '',
              role: 'admin'
            }
          }
        }
      } else {
        return {
          code: 401,
          message: '用户名或密码错误'
        }
      }
    }
  },
  {
    url: '/api/logout',
    method: 'post',
    response: () => {
      return {
        code: 200,
        message: '退出成功'
      }
    }
  },
  {
    url: '/api/user/info',
    method: 'get',
    response: () => {
      return {
        code: 200,
        message: '获取用户信息成功',
        data: {
          id: 1,
          username: 'admin',
          name: '管理员',
          avatar: '',
          role: 'admin',
          permissions: ['*']
        }
      }
    }
  }
] as MockMethod[]
