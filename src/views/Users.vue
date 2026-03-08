<template>
  <div class="user-box">
    <s-header :name="'我的'"></s-header>
    
    <div class="user-info">
      <div class="info">
        <img src="https://s.yezgea02.com/1604040746310/aaaddd.png"/>
        <div class="user-desc">
          <span>昵称：{{ state.user.nickName }}</span>
          <span>登录名：{{ state.user.loginName }}</span>
          <span class="name">个性签名：{{ state.user.introduceSign }}</span>
        </div>
      </div>
    </div>
    
    <ul class="user-list">
      <li @click="goTo('order')">
        <span>我的订单</span>
        <van-icon name="arrow" />
      </li>
      <li class="van-hairline--bottom order-types">
        <div class="order-type-item" @click="goTo('order', { status: 0 })">
          <van-icon name="pending-payment" />
          <span>待付款</span>
        </div>
        <div class="order-type-item" @click="goTo('order', { status: 1 })">
          <van-icon name="tosend" />
          <span>待发货</span>
        </div>
        <div class="order-type-item" @click="goTo('order', { status: 3 })">
          <van-icon name="logistics" />
          <span>已发货</span>
        </div>
        <div class="order-type-item" @click="goTo('order', { status: 4 })">
          <van-icon name="bag-o" />
          <span>已完成</span>
        </div>
        <div class="order-type-item" @click="goTo('order', { status: '' })">
          <van-icon name="orders-o" />
          <span>全部订单</span>
        </div>
      </li>
    </ul>

    <ul class="user-list">
      <li class="van-hairline--bottom" @click="goTo('address')">
        <span>地址管理</span>
        <van-icon name="arrow" />
      </li>
      <li class="van-hairline--bottom" @click="goTo('about')">
        <span>关于我们</span>
        <van-icon name="arrow" />
      </li>
    </ul>
    
    <div style="margin: 20px 10px;">
      <van-button color="#1baeae" block @click="handleLogout">退出登录</van-button>
    </div>
    
    <nav-bar></nav-bar>
  </div>
</template>

<script setup>
import { reactive, onMounted } from 'vue'
import { useRouter } from 'vue-router'
import sHeader from '@/components/SimpleHeader.vue'
import navBar from '@/components/NavBar.vue'
import { getUserInfo, logout } from '@/service/user'
import { setLocal } from '@/common/js/utils'
import { showSuccessToast } from 'vant'

const router = useRouter()
const state = reactive({
  user: {}
})

onMounted(async () => {
  // 获取用户信息
  const { data } = await getUserInfo()
  state.user = data
})

// 统一跳转函数
const goTo = (r, query) => {
  router.push({ path: r, query: query || {} })
}

// 退出登录
const handleLogout = async () => {
  const { resultCode } = await logout()
  if (resultCode == 200) {
    // 清除本地 Token
    setLocal('token', '')
    showSuccessToast('退出成功')
    // 跳回登录页
    window.location.href = '/login'
  }
}
</script>

<style lang="less" scoped>
  @import '../common/style/mixin';
  .user-box {
    .user-info {
      width: 94%;
      margin: 10px;
      height: 115px;
      background: linear-gradient(90deg, @primary, #51c7c7);
      box-shadow: 0 2px 5px #269090;
      border-radius: 6px;
      margin-top: 50px;
      .info {
        position: relative;
        display: flex;
        width: 100%;
        height: 100%;
        padding: 25px 20px;
        .boxSizing();
        img {
          .wh(60px, 60px);
          border-radius: 50%;
          margin-top: 4px;
        }
        .user-desc {
          display: flex;
          flex-direction: column;
          margin-left: 10px;
          line-height: 20px;
          font-size: 14px;
          color: #fff;
          span {
            color: #fff;
            font-size: 14px;
            padding: 2px 0;
          }
        }
      }
    }
    .user-list {
      padding: 0 20px;
      margin-top: 20px;
      li {
        height: 40px;
        line-height: 40px;
        display: flex;
        justify-content: space-between;
        font-size: 14px;
        .van-icon-arrow {
          margin-top: 13px;
        }
      }
      .order-types {
        width: 100%;
        height: auto; 
        padding: 15px 0;
        .order-type-item {
          display: flex;
          flex-direction: column;
          align-items: center;
          justify-content: center;
          width: 20%;
          .van-icon {
            font-size: 24px;
            margin-bottom: 5px;
          }
        }
      }
    }
  }
</style>