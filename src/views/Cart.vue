<template>
  <div class="cart-box">
    <s-header :name="'购物车'" :noback="true"></s-header>

    <div class="cart-body">
      <van-checkbox-group v-model="state.result" @change="groupChange">

        <van-swipe-cell :right-width="50" v-for="(item, index) in state.list" :key="index">
          <div class="good-item">
            <van-checkbox :name="item.cartItemId" />

            <div class="good-img">
              <img :src="item.goodsCoverImg" alt="" />
            </div>

            <div class="good-desc">
              <div class="good-title">
                <span>{{ item.goodsName }}</span>
                <span>x{{ item.goodsCount }}</span>
              </div>
              <div class="good-btn">
                <div class="price">¥{{ item.sellingPrice }}</div>
                <van-stepper integer :min="1" :max="5" :model-value="item.goodsCount" :name="item.cartItemId"
                  async-change @change="onChange" />
              </div>
            </div>
          </div>

          <template #right>
            <van-button square icon="delete" type="danger" class="delete-button" @click="deleteGood(item.cartItemId)" />
          </template>
        </van-swipe-cell>
      </van-checkbox-group>
    </div>

    <van-submit-bar v-if="state.list.length > 0" class="submit-all" :price="total * 100" button-text="结算"
      @submit="onSubmit"
      v-track="{ 
        eventId: 'click_checkout', 
        eventDesc: '点击购物车结算按钮', 
        itemCount: state.result.length, // 顺便记录他勾选了几个商品
        totalAmount: total // 记录结算金额
      }"
      >
      <van-checkbox v-model="state.checkAll" @click="allCheck">全选</van-checkbox>
    </van-submit-bar>

    <div class="empty" v-if="!state.list.length">
      <img class="empty-cart" src="https://s.yezgea02.com/1604041127880/empty-car.png" alt="空购物车">
      <div class="title">购物车空空如也</div>
      <van-button round color="#1baeae" type="primary" block @click="goTo">前往选购</van-button>
    </div>

    <nav-bar></nav-bar>
  </div>

</template>

<script setup>
import { reactive, onMounted, computed } from 'vue'
import { useRouter } from 'vue-router'
import { useCartStore } from '@/stores/cart'
import { getCart, modifyCart, deleteCartItem } from '@/service/cart'
import { showToast, showLoadingToast, closeToast, showFailToast } from 'vant'
import sHeader from '@/components/SimpleHeader.vue'
import navBar from '@/components/NavBar.vue'

const router = useRouter()
const cartStore = useCartStore()

const state = reactive({
  list: [],       // 购物车商品列表
  result: [],     // 选中的商品 ID 集合
  checkAll: true  // 是否全选
})

onMounted(() => {
  init()
})

const init = async () => {
  showLoadingToast({ message: '加载中...', forbidClick: true })
  const { data } = await getCart({ pageNumber: 1 })
  state.list = data
  // 默认全选：把所有 ID 放入 result 数组
  state.result = data.map(item => item.cartItemId)
  closeToast()
}

// 计算总价 (Vue 的 computed 属性，依赖变化时自动重新计算)
const total = computed(() => {
  let sum = 0
  let _list = state.list.filter(item => state.result.includes(item.cartItemId))
  _list.forEach(item => {
    sum += item.goodsCount * item.sellingPrice
  })
  return sum
})

// 监听全选按钮点击
const allCheck = () => {
  if (!state.checkAll) {
    state.result = state.list.map(item => item.cartItemId)
  } else {
    state.result = []
  }
}

// 监听复选框组变化
const groupChange = (result) => {
  if (result.length == state.list.length) {
    state.checkAll = true
  } else {
    state.checkAll = false
  }
  state.result = result
}

// 修改数量
const onChange = async (value, detail) => {
  // 注意：Vant 的 Stepper 事件里，detail.name 是我们绑定的 cartItemId
  if (value > 5) {
    showFailToast('超出单个商品最大购买数量')
    return
  }
  showLoadingToast({ message: '修改中...', forbidClick: true })
  const { resultCode } = await modifyCart({
    cartItemId: detail.name,
    goodsCount: value
  })
  if (resultCode == 200) {
    // 修改成功后，手动更新本地列表的数量，避免重新请求接口导致闪烁
    state.list.forEach(item => {
      if (item.cartItemId == detail.name) {
        item.goodsCount = value
      }
    })
  }
  closeToast()
}

// 删除商品
const deleteGood = async (id) => {
  const { resultCode } = await deleteCartItem(id)
  if (resultCode == 200) {
    cartStore.updateCart() // 更新底部导航栏的小红点
    init() // 重新拉取列表
  }
}

// 结算
const onSubmit = () => {
  if (state.result.length == 0) {
    showFailToast('请选择商品进行结算')
    return
  }
  router.push({ path: '/create-order', query: { cartItemIds: JSON.stringify(state.result) } })
  showToast('跳转结算页 -> (下章实现)')
}

const goTo = () => {
  router.push({ path: '/home' })
}
</script>

<style lang="less" scoped>
@import '../common/style/mixin';

.cart-box {
  .cart-body {
    margin: 60px 0 100px 0;
    padding-left: 10px;
    .good-item {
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
          .van-icon-delete {
            font-size: 20px;
            margin-top: 4px;
          }
        }
      }
    }
    .delete-button {
      height: 100%;
    }
  }
  
  .empty {
    width: 50%;
    margin: 0 auto;
    text-align: center;
    margin-top: 200px;
    .empty-cart {
      width: 150px;
      margin-bottom: 20px;
    }
    .van-icon-smile-o {
      font-size: 50px;
    }
    .title {
      font-size: 16px;
      margin-bottom: 20px;
    }
  }
  
  .submit-all {
    margin-bottom: 50px; // 避开底部导航栏
    z-index: 110 !important;
  }
}
</style>