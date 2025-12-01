import axios from 'axios'

// 定义请求方法类型
export type Method = 'GET' | 'POST' | 'PUT' | 'DELETE' | 'PATCH' | 'HEAD' | 'OPTIONS'

// 定义请求配置接口
export interface RequestConfig {
  url: string
  method: Method
  data?: any
  params?: any
  headers?:any
  timeout?: number
  useFetch?: boolean // 是否使用fetch而不是axios
}

// 定义响应接口
export interface ResponseData {
  code: number
  message: string
  data: any
}

// 创建axios实例
const axiosInstance = axios.create({
  timeout: 5000
})

// 请求拦截器
axiosInstance.interceptors.request.use(
  config => {
    // 可以在这里添加token等请求头信息
    return config
  },
  error => {
    console.error('请求错误:', error)
    return Promise.reject(error)
  }
)

// 响应拦截器
axiosInstance.interceptors.response.use(
  response => {
    return response
  },
  error => {
    console.error('响应错误:', error)
    return Promise.reject(error)
  }
)

// 封装fetch请求
const fetchRequest = async (config: RequestConfig): Promise<ResponseData> => {
  const {
    url,
    method,
    data,
    params,
    headers = {},
    timeout = 5000
  } = config

  // 构建完整URL（处理params）
  let fullUrl = url
  if (params) {
    const searchParams = new URLSearchParams()
    Object.entries(params).forEach(([key, value]) => {
      if (value !== undefined && value !== null) {
        searchParams.append(key, String(value))
      }
    })
    const paramsString = searchParams.toString()
    if (paramsString) {
      fullUrl += (fullUrl.includes('?') ? '&' : '?') + paramsString
    }
  }

  // 构建fetch选项
  const fetchOptions: RequestInit = {
    method,
    headers: {
      'Content-Type': 'application/json',
      ...headers
    },
    credentials: 'same-origin' // 只在同源请求中包含cookie
  }

  // 添加请求体（如果有）
  if (data && (method === 'POST' || method === 'PUT' || method === 'PATCH')) {
    fetchOptions.body = JSON.stringify(data)
  }

  // 超时处理
  const controller = new AbortController()
  const timeoutId = setTimeout(() => controller.abort(), timeout)

  try {
    const response = await fetch(fullUrl, {
      ...fetchOptions,
      signal: controller.signal
    })

    clearTimeout(timeoutId)

    if (!response.ok) {
      throw new Error(`HTTP error! status: ${response.status}`)
    }

    const responseData = await response.json()
    return responseData as ResponseData
  } catch (error) {
    clearTimeout(timeoutId)
    if (error instanceof DOMException && error.name === 'AbortError') {
      throw new Error('请求超时')
    }
    throw error
  }
}

// 主请求函数
export const request = (config: RequestConfig) => {
  return fetchRequest(config)
}

