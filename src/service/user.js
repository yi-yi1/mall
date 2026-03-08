
import axios from '../utils/axios';


//登录接口
export function login(prams) {
  return axios.post('/user/login', prams);
}

//注册接口
export function register(prams) {
  return axios.post('/user/register', prams);
}
//获取用户信息接口
export function getUserInfo() {
  return axios.get('/user/info');
}
export function logout() {
  return axios.post('/user/logout');
}