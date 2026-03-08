import axios  from '../utils/axios';

// 1. 获取收货地址列表
export function getAddressList() {
  return axios.get('/address');
}
// 2. 获取地址详情 (编辑时用)
export function getAddressDetail(id) {
  return axios.get(`/address/${id}`)
}
// 3. 新增地址
export function addAddress(params) {
  return axios.post('/address', params)
}
// 4. 修改地址
export function editAddress(params) {
  return axios.put('/address', params)
}
// 5. 删除地址
export function deleteAddress(id) {
  return axios.delete(`/address/${id}`)
}
// 6. 获取默认地址
export function getDefaultAddress() {
  return axios.get('/address/default')
}