<template>
  <div class="home">
    <header class="home-header wrap" :class="{ active: headerScroll }">
      <router-link tag="i" to="./category">
        <i class="iconfont icon-Menu"></i>
      </router-link>
      
      <div class="header-search">
        <span class="app-name">商城</span>
        <i class="iconfont icon-search"></i>
        <router-link tag="span" class="search-title" to="./product-list?from=home">山河无恙，人间皆安</router-link>
      </div>
      
      <router-link class="login" tag="span" to="./login" v-if="!isLogin">登录</router-link>
      <router-link class="login" tag="span" to="./user" v-else>
        <van-icon name="manager-o" />
      </router-link>
    </header>
<!-- 轮播组件 -->
    <swiper :list="state.swiperList"></swiper>

    <div class="category-list">
      <div v-for="item in state.categoryList" :key="item.categoryId" @click="tip">
        <i class="iconfont" :class="item.icon"></i>
        <span>{{ item.name }}</span>
      </div>
    </div>

    <div class="good">
      <header class="good-header">新品上线</header>
      <div class="good-box">
        <div class="good-item" v-for="item in state.newGoodses" :key="item.goodsId" @click="goToDetail(item)">
          <img :src="$filters.prefix(item.goodsCoverImg)" alt="">
          <div class="good-desc">
            <div class="title">{{ item.goodsName }}</div>
            <div class="price">¥ {{ item.sellingPrice }}</div>
          </div>
        </div>
      </div>
    </div>
    
    <nav-bar />
  </div>
</template>

<script setup>
import { reactive, onMounted, nextTick } from 'vue'
import { useRouter } from 'vue-router'
import { getHome } from '@/service/home'
import { getLocal } from '@/common/js/utils'
import { showToast } from 'vant'
import swiper from '@/components/Swiper.vue'
import navBar from '@/components/NavBar.vue'

const router = useRouter()
const state = reactive({
  swiperList: [], // 轮播图列表
  isLogin: false, // 是否已登录
  headerScroll: false, // 是否滚动触发变色
  categoryList: [
    // 这里先写死一些分类数据，模拟金刚区
    {
      name: '超市',
      icon: 'icon-xueshengchaoshixiaofei',
      categoryId: 100001
    },
    {
      name: '服饰',
      icon: 'icon-fushi',
      categoryId: 100003
    },
    {
      name: '全球购',
      icon: 'icon-quanqiugou1',
      categoryId: 100002
    },
    {
      name: '生鲜',
      icon: 'icon-shengxian',
      categoryId: 100004
    },
    {
      name: '到家',
      icon: 'icon-zhisongdaojia',
      categoryId: 100005
    },
  ],
  newGoodses: [], // 新品列表
  hots: [],
  recommends: [],
})

onMounted(async () => {
  const token = getLocal('token')
  if (token) {
    state.isLogin = true
  }
  
  // 请求接口数据
  const { data } = await getHome()
  state.swiperList = data.carousels
  state.newGoodses = data.newGoodses
  state.hots = data.hotGoodses
  state.recommends = data.recommendGoodses

  // 监听滚动事件，处理顶部栏变色
  window.addEventListener('scroll', () => {
    let scrollTop = window.pageYOffset || document.documentElement.scrollTop || document.body.scrollTop
    scrollTop > 100 ? (state.headerScroll = true) : (state.headerScroll = false)
  })
})

const goToDetail = (item) => {
  router.push({ path: `/product/${item.goodsId}` })
}

const tip = () => {
  showToast('敬请期待')
}
</script>

<style lang="less" scoped>
@import '../common/style/mixin';

.home {
  padding-bottom: 100px; // 防止被底部导航遮挡
  
  .home-header {
    position: fixed;
    left: 0;
    top: 0;
    .wh(100%, 50px);
    .fj();
    line-height: 50px;
    padding: 0 15px;
    .boxSizing();
    font-size: 15px;
    color: #fff;
    z-index: 10000;
    
    // 滚动后的样式：变绿
    &.active {
      background: @primary;
      .nbmenu2 { color: #fff; }
      .login { color: #fff; }
    }
    
    .nbmenu2 {
      color: @primary;
    }
    
    .header-search {
      display: flex;
      width: 74%;
      line-height: 20px;
      margin: 10px 0;
      padding: 5px 0;
      color: #232326;
      background: rgba(255, 255, 255, .7);
      border-radius: 20px;
      .app-name {
        padding: 0 10px;
        color: @primary;
        font-size: 20px;
        font-weight: bold;
        border-right: 1px solid #666;
      }
      .icon-search {
        padding: 0 10px;
        font-size: 17px;
      }
      .search-title {
        font-size: 12px;
        color: #666;
        line-height: 21px;
      }
    }
    
    .login {
      color: @primary;
      line-height: 52px;
      .van-icon-manager-o {
        font-size: 20px;
        vertical-align: -3px;
      }
    }
  }

  .category-list {
    display: flex;
    flex-shrink: 0;
    flex-wrap: wrap;
    width: 100%;
    padding-bottom: 13px;
    div {
      display: flex;
      flex-direction: column;
      width: 20%;
      text-align: center;
      .iconfont {
      // font-size: 16px; /* 控制图标大小 */
      margin: 13px auto 8px auto; /* 核心：靠这个把它往下推，并居中 */
      display: block; /* 让它像图片一样独占一行 */
    }
    }
  }
  
  .good {
    .good-header {
      background: #f9f9f9;
      height: 50px;
      line-height: 50px;
      text-align: center;
      color: @primary;
      font-size: 16px;
      font-weight: 500;
    }
    .good-box {
      display: flex;
      justify-content: flex-start;
      flex-wrap: wrap;
      .good-item {
        box-sizing: border-box;
        width: 50%;
        border-bottom: 1px solid #e9e9e9;
        padding: 10px 10px;
        img {
          display: block;
          width: 120px;
          margin: 0 auto;
        }
        .good-desc {
          text-align: center;
          font-size: 14px;
          padding: 10px 0;
          .title {
            color: #222333;
          }
          .price {
            color: @primary;
          }
        }
        // 奇数项加个右边框
        &:nth-child(2n + 1) {
          border-right: 1px solid #e9e9e9;
        }
      }
    }
  }
}
</style>