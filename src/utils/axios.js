import axios from "axios";
import { showToast, showFailToast } from "vant"; //vant 提示组件
import router from "@/router"; //路由实例, 用于跳转页面
import { getLocal } from "@/common/js/utils"; //工具函数 获取本地存储

//import.meta.env.MODE 获取当前环境变量是开发环境还是生产环境
axios.defaults.baseURL = import.meta.env.MODE == 'development' 
  // 开发环境 (development) 使用 '/api/v1'，这样请求就会发给 localhost:8080/api/v1，从而触发代理
  ? '/api/v1' 
  : '//backend-api-01.newbee.ltd/api/v1'

//允许跨域携带cookie
axios.defaults.withCredentials = true;
axios.defaults.headers['X-Requested-With'] = 'XMLHttpRequest';

axios.defaults.headers['token'] = getLocal('token') || '';
axios.defaults.headers.post['Content-Type'] = 'application/json';

//响应拦截器
axios.interceptors.response.use(res => {
  if(typeof res.data !== 'object') {
    showFailToast('服务端异常');
    return Promise.reject(res);
  }
  if(res.data.resultCode !== 200) {
    if(res.data.message) showFailToast(res.data.message);
    // 416表示未登录或者token过期，强制跳转到登录页面
    if(res.data.resultCode === 416) {
      router.push('/login');
    }
    return Promise.reject(res.data);
  }
  //一切正常，返回数据
  return res.data;
})
export default axios;


