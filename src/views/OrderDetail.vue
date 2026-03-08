<template>
  <div class="order-detail-box">
    <s-header :name="'订单详情'" @callback="close"></s-header>
    
    <div class="order-status">
      <div class="status-item">
        <label>订单状态：</label>
        <span>{{ state.detail.orderStatusString }}</span>
      </div>
      <div class="status-item">
        <label>订单编号：</label>
        <span>{{ state.detail.orderNo }}</span>
      </div>
      <div class="status-item">
        <label>下单时间：</label>
        <span>{{ state.detail.createTime }}</span>
      </div>
      <van-button v-if="state.detail.orderStatus == 0" style="margin-bottom: 10px" color="#1baeae" block @click="showPaySheet">去支付</van-button>
      <van-button v-if="state.detail.orderStatus == 0" block @click="handleCancelOrder">取消订单</van-button>
    </div>
    
    <div class="order-price">
      <div class="price-item">
        <label>商品金额：</label>
        <span>¥ {{ state.detail.totalPrice }}</span>
      </div>
      <div class="price-item">
        <label>配送方式：</label>
        <span>普通快递</span>
      </div>
    </div>
    
    <div class="order-goods">
      <van-card
        v-for="item in state.detail.orderItemVOS"
        :key="item.goodsId"
        :num="item.goodsCount"
        :price="item.sellingPrice"
        desc="全场包邮"
        :title="item.goodsName"
        :thumb="item.goodsCoverImg"
      />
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
import { reactive, onMounted } from 'vue'
import { useRoute, useRouter } from 'vue-router'
import { getOrderDetail, cancelOrder, payOrder } from '@/service/order'
import { showConfirmDialog, showSuccessToast, showToast } from 'vant'
import sHeader from '@/components/SimpleHeader.vue'

const route = useRoute()
const router = useRouter()
const state = reactive({
  detail: {},
  showPay: false
})

onMounted(() => {
  init()
})

const init = async () => {
  const { id } = route.query
  const { data } = await getOrderDetail(id)
  state.detail = data
}

// 唤起支付弹窗
const showPaySheet = () => {
  state.showPay = true
}

// 真正去支付
const handlePayOrder = async (type) => {
  await payOrder({ orderNo: state.detail.orderNo, payType: type })
  showSuccessToast('支付成功')
  state.showPay = false
  init() // 刷新页面状态
}

// 取消订单
const handleCancelOrder = () => {
  showConfirmDialog({
    title: '确认取消订单？',
  }).then(async () => {
    const { resultCode } = await cancelOrder(state.detail.orderNo)
    if (resultCode == 200) {
      showSuccessToast('取消成功')
      init()
    }
  }).catch(() => {
    // on cancel
  });
}

const close = () => {
  router.back()
}
</script>

<style lang="less" scoped>
  .order-detail-box {
    background: #f7f7f7;
    .order-status {
      background: #fff;
      padding: 20px;
      font-size: 15px;
      .status-item {
        margin-bottom: 10px;
        label {
          color: #999;
        }
      }
    }
    .order-price {
      background: #fff;
      margin: 20px 0;
      padding: 20px;
      font-size: 15px;
      .price-item {
        margin-bottom: 10px;
        label {
          color: #999;
        }
      }
    }
    .van-card {
      margin-top: 0;
    }
    .van-card__content {
      display: flex;
      flex-direction: column;
      justify-content: center;
    }
  }
</style>