import axios from '../utils/axios'

// 1. 生成订单
export function createOrder(params) {
  return axios.post('/saveOrder', params)
}

// 2. 模拟支付
export function payOrder(params) {
  return axios.get('/paySuccess', { params })
}

// 3. 获取订单列表
export function getOrderList(params) {
  return axios.get('/order', { params })
}

// 4. 获取订单详情
export function getOrderDetail(id) {
  return axios.get(`/order/${id}`)
}

// 5. 取消订单
export function cancelOrder(id) {
  return axios.put(`/order/${id}/cancel`)
}