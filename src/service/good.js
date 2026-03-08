import axios from '../utils/axios'
// 1. 获取商品详情（以后做详情页要用）
export function getDetail(id) {
  return axios.get(`/goods/detail/${id}`);
}
// 2. 获取全部分类数据（本章重点！）
// 后端会一次性返回所有层级的分类树（一级->二级->三级）
export function getCategory() {
  return axios.get('/categories');
}
// 3. 搜索商品（以后做搜索页要用）
export function search(params) {
  return axios.get('/search', { params });
}