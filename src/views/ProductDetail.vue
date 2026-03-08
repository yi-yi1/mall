<template>
  <div class="product-detail">
    <s-header :name="'商品详情'"></s-header>
    
    <div class="detail-content">
      <div class="detail-swipe-wrap">
        <van-swipe class="my-swipe" indicator-color="#1baeae">
          <van-swipe-item v-for="(item, index) in state.detail.goodsCarouselList" :key="index">
            <img :src="item" alt="">
          </van-swipe-item>
        </van-swipe>
      </div>
      
      <div class="product-info">
        <div class="product-title">
          {{ state.detail.goodsName }}
        </div>
        <div class="product-desc">免邮费 顺丰快递</div>
        <div class="product-price">
          <span>¥{{ state.detail.sellingPrice }}</span>
        </div>
      </div>
      
      <div class="product-intro">
        <ul class="product-intro-nav">
          <li>商品介绍</li>
        </ul>
        <div class="product-content" v-html="state.detail.goodsDetailContent"></div>
      </div>
    </div>
    
    <van-action-bar>
      <van-action-bar-icon icon="chat-o" text="客服" />
      <van-action-bar-icon icon="cart-o" :badge="!cart.count ? '' : cart.count" @click="goTo()" text="购物车" />
      <van-action-bar-button type="warning" @click="handleAddCart" text="加入购物车" />
      <van-action-bar-button type="danger" @click="goToCart" text="立即购买" />
    </van-action-bar>
  </div>
</template>

<script setup>
import { reactive, onMounted, nextTick } from 'vue'
import { useRoute, useRouter } from 'vue-router'
import { useCartStore } from '@/stores/cart'
import { getDetail } from '@/service/good'
import { addCart } from '@/service/cart'
import sHeader from '@/components/SimpleHeader.vue'
import { showSuccessToast, showFailToast } from 'vant'

const route = useRoute()
const router = useRouter()
const cart = useCartStore()

const state = reactive({
  detail: {
    goodsCarouselList: [] // 轮播图
  }
})

onMounted(async () => {
  // 获取 URL 上的 id 参数，例如 /product/101 中的 101
  const { id } = route.params
  // 请求详情接口
  const { data } = await getDetail(id)
  state.detail = data
  // 更新购物车角标
  cart.updateCart()
})

// 跳转到购物车页面
const goTo = () => {
  router.push({ path: '/cart' })
}

// 加入购物车逻辑
const handleAddCart = async () => {
  // 调用接口
  const { resultCode } = await addCart({
    goodsCount: 1,
    goodsId: state.detail.goodsId
  })
  if (resultCode == 200) {
    showSuccessToast('添加成功')
    cart.updateCart() // 重新获取购物车数量，更新角标
  }
}

// 立即购买（简化逻辑：先加购物车再跳过去）
const goToCart = async () => {
  await handleAddCart()
  router.push({ path: '/cart' })
}
</script>


<style lang="less" scoped>
  @import '../common/style/mixin';
  .product-detail {
    .detail-header {
      position: fixed;
      top: 0;
      left: 0;
      z-index: 10000;
      .fj();
      .wh(100%, 44px);
      line-height: 44px;
      padding: 0 10px;
      .boxSizing();
      color: #252525;
      background: #fff;
      border-bottom: 1px solid #dcdcdc;
      .product-name {
        font-size: 14px;
      }
    }
    .detail-content {
      height: calc(100vh - 50px);
      overflow-y: auto; // 允许垂直滚动
      padding-top: 44px; // 避开顶部 Header
      padding-bottom: 50px; // 避开底部操作栏
      .detail-swipe-wrap {
        .my-swipe .van-swipe-item {
          img {
            width: 100%;
            // height: 300px;
          }
        }
      }
      .product-info {
        padding: 0 10px;
        .product-title {
          font-size: 18px;
          text-align: left;
          color: #333;
        }
        .product-desc {
          font-size: 14px;
          text-align: left;
          color: #999;
          padding: 5px 0;
        }
        .product-price {
          .fj();
          span {
            color: #F63515;
            font-size: 22px;
          }
        }
      }
      .product-intro {
        width: 100%;
        padding-bottom: 50px;
        .product-intro-nav {
          display: flex;
          align-items: center;
          justify-content: center;
          width: 100%;
          height: 40px;
          background: #F2F2F2;
          li {
            padding: 10px;
          }
        }
        .product-content {
          padding: 0 20px;
          img {
            width: 100%;
          }
        }
      }
    }
  }
</style>