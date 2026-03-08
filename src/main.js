import { createApp } from "vue"
import{ createPinia } from "pinia"
import App from './App.vue'
import router from './router/index.js' //导入路由实例
import trackDirective from './directives/track' //导入自定义指令

if(import.meta.env.MODE === 'development') {
  import('./mock/index.js') //开发环境下加载mock模拟数据
}
import 'lib-flexible/flexible' //用于移动端适配
import 'vant/es/toast/style' // 函数式组件需要单独引入

const app = createApp(App) //根据组件APP创建一个vue应用实例，启动一个vue应用的第一步
app.use(createPinia())//安装pinia状态管理插件 插件/库需要在mount之前安装
// 注册全局自定义指令 v-track
app.directive('track', trackDirective)
app.use(router)

//处理照片，拼接上前缀
app.config.globalProperties.$filters = {
  prefix(url) {
    if(url && url.startsWith('http')) {
      return url
    } else {
      url = `http://backend-api-01.newbee.ltd${url}` 
      return url
    }
  }
}
app.mount("#app") //把vue应用实例挂载到index.html中的id为app的容器中