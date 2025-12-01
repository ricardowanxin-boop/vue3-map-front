import { request } from '../http/index'
// 获取商品列表
export const getProducts = (params: any) => {
  return request({
    url: 'http://192.168.2.34:3000/api/products',
    method: 'POST',
    data: params
  })
}