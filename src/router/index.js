import { createRouter,createWebHashHistory } from "vue-router";

//定义路由表
const routes = [
  {
    path: '/',
    redirect: '/home' //访问根路径时，重定向到/home
  },
  {
    path: '/home',
    name: 'home',
    //路由懒加载,只有访问该路由时才加载对应的组件
    component: () => import('@/views/Home.vue'),
    meta: {
      index: 1 //index用于页面做切换时层级判断
    }
  },
  {
    path: '/login',
    name: 'login',
    //路由懒加载,只有访问该路由时才加载对应的组件
    component: () => import('@/views/Login.vue'),
    meta: {
      index: 1
    }
  },
  {
    path: '/category',
    name: 'category',
    component: () => import('@/views/Category.vue'),
    meta: {
      index: 1 
    }
  },
  {
    path: '/product/:id', // :id 表示这是一个动态参数
    name: 'product',
    component: () => import('@/views/ProductDetail.vue'),
    meta: {
      index: 3
    }
  },
  {
    path: '/cart',
    name: 'cart',
    component: () => import('@/views/Cart.vue'),
    meta: {
      index: 1
    }
  },
  {
    path: '/address',
    name: 'address',
    component: () => import('@/views/Address.vue'),
    meta: {
      index: 1
    }
  },
  {
    path: '/address-edit',
    name: 'address-edit',
    component: () => import('@/views/AddressEdit.vue'),
    meta: {
      index: 1
    }
  },
  {
    path: '/create-order',
    name: 'create-order',
    component: () => import('@/views/CreateOrder.vue'),
    meta: { index: 2 }
  },
  {
    path: '/order', // 订单列表页 
    name: 'order',
    component: () => import('@/views/Order.vue'), 
    meta: { index: 2 }
  },
  {
  path: '/order-detail',
  name: 'order-detail',
  component: () => import('@/views/OrderDetail.vue'),
  meta: { index: 3 }
},
{
  path: '/user',
  name: 'user',
  component: () => import('@/views/Users.vue'),
  meta: { index: 1 }
}
]

//创建路由实例
const router = createRouter({
  //使用hash模式的路由,路径中带有#号，这种部署简单，不需要服务器配置
  history: createWebHashHistory(),
  routes //路由表
})

export default router;