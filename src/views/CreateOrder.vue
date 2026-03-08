<template>
  <div class="create-order">
    <s-header :name="'生成订单'"></s-header>
    
    <div class="address-wrap" @click="goToAddress">
      <div class="name">
        <span>{{ state.address.userName }}</span>
        <span>{{ state.address.userPhone }}</span>
      </div>
      <div class="address">
        {{ state.address.provinceName }} {{ state.address.cityName }} {{ state.address.regionName }} {{ state.address.detailAddress }}
      </div>
      <van-icon class="arrow" name="arrow" />
    </div>
    
    <div class="good">
      <div class="good-item" v-for="(item, index) in state.cartList" :key="index">
        <div class="good-img"><img :src="item.goodsCoverImg" alt=""></div>
        <div class="good-desc">
          <div class="good-title">
            <span>{{ item.goodsName }}</span>
            <span>x{{ item.goodsCount }}</span>
          </div>
          <div class="good-btn">
            <div class="price">¥{{ item.sellingPrice }}</div>
          </div>
        </div>
      </div>
    </div>
    
    <div class="pay-wrap">
      <div class="price">
        <span>商品金额</span>
        <span>¥{{ state.total }}</span>
      </div>
      <van-button @click="handleCreateOrder" class="pay-btn" color="#1baeae" type="primary" block>生成订单</van-button>
    </div>
    
    <van-popup
      v-model:show="state.showPay"
      position="bottom"
      :style="{ height: '30%' }"
    >
      <div :style="{ width: '90%', margin: '0 auto', padding: '20px 0' }">
        <van-button :style="{ marginBottom: '10px' }" color="#1989fa" block @click="handlePayOrder(1)">支付宝支付</van-button>
        <van-button color="#4fc08d" block @click="handlePayOrder(2)">微信支付</van-button>
      </div>
    </van-popup>
  </div>
</template>

<script setup>
import { reactive, onMounted, computed } from 'vue'
import { useRoute, useRouter } from 'vue-router'
import { getCart } from '@/service/cart'
import { getDefaultAddress, getAddressDetail } from '@/service/address'
import { createOrder, payOrder } from '@/service/order'
import { setLocal, getLocal } from '@/common/js/utils'
import { showToast, showLoadingToast, closeToast, showSuccessToast } from 'vant'
import sHeader from '@/components/SimpleHeader.vue'

const router = useRouter()
const route = useRoute()

const state = reactive({
  cartList: [],   // 要购买的商品列表
  address: {},    // 收货地址
  showPay: false, // 是否显示支付弹窗
  orderNo: '',    // 订单号
  cartItemIds: [] // 购物车项 ID 数组
})

// 计算总价
const stateTotal = computed(() => {
  let sum = 0
  state.cartList.forEach(item => {
    sum += item.goodsCount * item.sellingPrice
  })
  return sum
})
// 方便模板里直接用 state.total
state.total = stateTotal

onMounted(async () => {
  init()
})

const init = async () => {
  showLoadingToast({ message: '加载中...', forbidClick: true })
  
  // 1. 获取要购买的商品 (从购物车 Mock 接口拿所有商品，简化逻辑)
  // 真实项目应该只拿选中的商品，可以通过 route.query 传 ID 过来筛选
  const { data: cartData } = await getCart({ pageNumber: 1 })
  state.cartList = cartData
  
  // 2. 获取收货地址
  // 如果 URL 里带有 addressId，说明用户刚去选了地址回来，优先用选中的
  const { addressId } = route.query
  if (addressId) {
    const { data: addressData } = await getAddressDetail(addressId)
    state.address = addressData
  } else {
    // 否则用默认地址
    const { data: addressData } = await getDefaultAddress()
    state.address = addressData || {} // 防止没有默认地址报错
  }
  
  closeToast()
}

// 跳转到地址列表去选择
const goToAddress = () => {
  router.push({ path: '/address', query: { from: 'create-order' } })
}

// 生成订单
const handleCreateOrder = async () => {
  if (!state.address.addressId) {
    showToast('请填写收货地址')
    return
  }
  
  const params = {
    addressId: state.address.addressId,
    cartItemIds: state.cartList.map(item => item.cartItemId) // 告诉后端买了哪些
  }
  
  const { data } = await createOrder(params)
  // 拿到订单号，保存起来
  setLocal('cartItemIds', JSON.stringify(state.cartItemIds))
  state.orderNo = data // 后端返回的订单号
  state.showPay = true // 弹出支付选择框
}

// 支付
const handlePayOrder = async (type) => {
  await payOrder({ orderNo: state.orderNo, payType: type })
  showSuccessToast('支付成功')
  setTimeout(() => {
    router.push({ path: '/order' }) // 跳转到订单列表页
  }, 2000)
}
</script>

<style lang="less" scoped>
  @import '../common/style/mixin';
  .create-order {
    background: #f9f9f9;
    .address-wrap {
      margin-bottom: 20px;
      background: #fff;
      position: relative;
      margin-top: 44px;
      font-size: 14px;
      padding: 15px;
      color: #222333;
      .name, .address {
        margin: 10px 0;
      }
      .arrow {
        position: absolute;
        right: 10px;
        top: 50%;
        transform: translateY(-50%);
        font-size: 20px;
      }
      &::before {
        position: absolute;
        right: 0;
        bottom: 0;
        left: 0;
        height: 2px;
        background: -webkit-repeating-linear-gradient(135deg, #ff6c6c 0, #ff6c6c 20%, transparent 0, transparent 25%, #1989fa 0, #1989fa 45%, transparent 0, transparent 50%);
        background: repeating-linear-gradient(-45deg, #ff6c6c 0, #ff6c6c 20%, transparent 0, transparent 25%, #1989fa 0, #1989fa 45%, transparent 0, transparent 50%);
        background-size: 80px;
        content: '';
      }
    }
    .good {
      margin-bottom: 120px;
    }
    .good-item {
      padding: 10px;
      background: #fff;
      display: flex;
      .good-img {
        img {
          .wh(100px, 100px);
        }
      }
      .good-desc {
        display: flex;
        flex-direction: column;
        justify-content: space-between;
        flex: 1;
        padding: 20px;
        .good-title {
          display: flex;
          justify-content: space-between;
        }
        .good-btn {
          display: flex;
          justify-content: space-between;
          .price {
            font-size: 16px;
            color: red;
            line-height: 28px;
          }
        }
      }
    }
    .pay-wrap {
      position: fixed;
      bottom: 0;
      left: 0;
      width: 100%;
      background: #fff;
      padding: 10px 0;
      padding-bottom: 50px;
      border-top: 1px solid #e9e9e9;
      >div {
        display: flex;
        justify-content: space-between;
        padding: 0 5%;
        margin: 10px 0;
        font-size: 14px;
        span:nth-child(2) {
          color: red;
          font-size: 18px;
        }
      }
      .pay-btn {
        position: fixed;
        bottom: 7px;
        right: 0;
        left: 0;
        width: 90%;
        margin: 0 auto;
      }
    }
  }
</style>