// src/service/cart.js
import axios from '../utils/axios'

// 添加商品到购物车
export function addCart(params) {
  return axios.post('/shop-cart', params);
}

// 修改购物车商品数量
export function modifyCart(params) {
  return axios.put('/shop-cart', params);
}

// 获取购物车列表
export function getCart(params) {
  return axios.get('/shop-cart', { params });
}

// 删除购物车项
export function deleteCartItem(id) {
  return axios.delete(`/shop-cart/${id}`);
}