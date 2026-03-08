<template>
  <div class="order-box">
    <s-header :name="'我的订单'" :back="'/user'"></s-header>
    
    <van-tabs @click-tab="onChangeTab" :color="'#1baeae'" :title-active-color="'#1baeae'" class="order-tab" v-model:active="state.status">
      <van-tab title="全部" name=""></van-tab>
      <van-tab title="待付款" name="0"></van-tab>
      <van-tab title="待确认" name="1"></van-tab>
      <van-tab title="待发货" name="2"></van-tab>
      <van-tab title="已发货" name="3"></van-tab>
      <van-tab title="交易完成" name="4"></van-tab>
    </van-tabs>
    
    <div class="content">
      <van-pull-refresh v-model="state.refreshing" @refresh="onRefresh" class="order-list-refresh">
        
        <div v-bind="containerProps" class="virtual-scroll-container" @scroll="onScroll">
          <div v-bind="wrapperProps">
            
            <div v-for="item in list" :key="item.index" class="order-item-box" @click="goToDetail(item.data.orderNo)">
              <div class="order-item-header">
                <span>订单时间：{{ item.data.createTime }}</span>
                <span class="status-text">{{ item.data.orderStatusString }}</span>
              </div>
              
              <div v-for="(one, idx) in item.data.orderItemVOS" :key="idx" class="good-item">
                <div class="good-img"><img :src="one.goodsCoverImg" alt=""></div>
                <div class="good-desc">
                  <div class="good-title">
                    <span>{{ one.goodsName }}</span>
                    <span>x{{ one.goodsCount }}</span>
                  </div>
                  <div class="good-btn">
                    <div class="price">¥{{ one.sellingPrice }}</div>
                  </div>
                </div>
              </div>
              
              <div class="order-item-bottom">
                <span>订单总价：¥{{ item.data.totalPrice }}</span>
                <van-button v-if="item.data.orderStatus == 0" class="pay-btn" size="small" type="primary" color="#1baeae" @click.stop="handlePay(item.data.orderNo)">去支付</van-button>
              </div>
            </div>

            <div class="bottom-tips">
              <span v-if="state.loading">加载中...</span>
              <span v-if="state.finished && allDataList.length > 0">没有更多了</span>
              <span v-if="!state.loading && allDataList.length === 0">暂无订单数据</span>
            </div>

          </div>
        </div>

      </van-pull-refresh>
    </div>
  </div>
</template>

<script setup>
import { reactive, ref, onMounted } from 'vue'
import { useRouter } from 'vue-router'
import { getOrderList } from '@/service/order'
import sHeader from '@/components/SimpleHeader.vue'
import { useVirtualList, useDebounceFn, useThrottleFn } from '@vueuse/core'

const router = useRouter()
const state = reactive({
  status: '', 
  loading: false,
  finished: false,
  refreshing: false,
  page: 1,
  totalPage: 0
})

// 用来存放所有页积累的数据
const allDataList = ref([])

// 接入 VueUse 虚拟列表
const { list, containerProps, wrapperProps } = useVirtualList(
  allDataList,
  {
    itemHeight: 220, // 卡片预估高度
  }
)

onMounted(() => {
  onLoad()
})

// 加载数据 (初始化或触底时触发)
const onLoad = async () => {
  if (state.loading || state.finished) return;
  state.loading = true

  const { data } = await getOrderList({ pageNumber: state.page, status: state.status })
  
  // 如果是下拉刷新，先清空旧数据
  if (state.refreshing) {
    allDataList.value = []
    state.refreshing = false
  }
  
  // 追加新一页的数据
  allDataList.value = allDataList.value.concat(data.list)
  state.totalPage = data.totalPage
  state.loading = false
  
  // 判断是否还有下一页
  if (state.page >= data.totalPage) {
    state.finished = true
  } else {
    state.page++
  }
}
// 监听虚拟列表滚动，实现触底自动加载下一页 给滚动事件加上节流 Throttle:每 200ms 最多执行一次触底判断
const onScroll = useThrottleFn((e) => {
  const { scrollTop, clientHeight, scrollHeight } = e.target
  if (scrollHeight - scrollTop - clientHeight < 50) {
    onLoad()
  }
}, 200)

// 切换 Tab
const onChangeTab = ({ name }) => {
  state.status = name
  onRefresh()
}

// 下拉刷新
const onRefresh = () => {
  state.refreshing = true
  state.finished = false
  state.loading = false
  state.page = 1
  onLoad()
}

// 跳转详情
const goToDetail = (id) => {
  router.push({ path: '/order-detail', query: { id } })
}

// 去支付 给点击支付加上防抖 Debounce:用户停止点击 500ms 后才真正触发
const handlePay = useDebounceFn((id) => {
  // 这里哪怕用户狂点，也只会执行最后一次跳转
  goToDetail(id)
}, 500)
</script>

<style lang="less" scoped>
  @import '../common/style/mixin';
  .order-box {
    .order-header {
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
      .order-name {
        font-size: 14px;
      }
    }
    .order-tab {
      position: fixed;
      left: 0;
      z-index: 1000;
      width: 100%;
      border-bottom: 1px solid #e9e9e9;
    }
    .content {
      height: calc(~"(100vh - 70px)");
      overflow: hidden;
      margin-top: 34px;
    }
    /* 虚拟列表必须有固定高度和滚动属性 */
    .virtual-scroll-container {
      height: calc(100vh - 84px);
      overflow-y: auto;
      background: #f9f9f9;
      -webkit-overflow-scrolling: touch;
    }
    .order-list-refresh {
      .van-pull-refresh__head {
        background: #f9f9f9;
      }
      .order-item-box {
        margin: 10px;
        border-radius: 8px;
        background-color: #fff;
        .order-item-header {
          padding: 10px 20px 0 20px;
          display: flex;
          justify-content: space-between;
        }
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
            }
          }
        }
        .order-item-bottom {
          padding: 10px 20px 10px 20px;
          display: flex;
          justify-content: space-between;
          align-items: center;
          .pay-btn {
            width: 80px;
            height: 30px;
            font-size: 13px;
          }
        }
      }
    }
    .bottom-tips {
      text-align: center;
      color: #999;
      font-size: 14px;
      padding: 15px 0;
    }
  }
</style>