<template>
  <div class="address-box">
    <s-header :name="'地址管理'" :back="state.backPath"></s-header>
    
    <div class="address-item">
      <van-address-list
        v-if="state.from != 'mine'"
        v-model="state.chosenAddressId"
        :list="state.list"
        default-tag-text="默认"
        @add="onAdd"
        @edit="onEdit"
        @select="onSelect"
      />
      <van-address-list
        v-else
        v-model="state.chosenAddressId"
        :list="state.list"
        default-tag-text="默认"
        @add="onAdd"
        @edit="onEdit"
      />
    </div>
  </div>
</template>

<script setup>
import { reactive, onMounted } from 'vue'
import { useRouter, useRoute } from 'vue-router'
import { getAddressList } from '@/service/address'
import sHeader from '@/components/SimpleHeader.vue'


const router = useRouter()
const route = useRoute()

const state = reactive({
  chosenAddressId: '1',
  list: [],
  from: route.query.from || '', //从当前路由的查询参数中获取，记录从哪个页面过来 
  backPath: ''
})

onMounted(async () => {
  // 如果是从“生成订单”页过来的，返回时应该回“生成订单”页
  if (state.from == 'create-order') {
    state.backPath = '/create-order'
  } else {
    state.backPath = '/user' // 否则返回个人中心
  }
  
  // 获取数据
  const { data } = await getAddressList()
  if (!data) {
    state.list = []
    return
  }
  // 数据格式转换：后端返回的字段可能和 Vant 组件要求的字段不一样
  // Vant 需要: id, name, tel, address, isDefault
  state.list = data.map(item => {
    return {
      id: item.addressId,
      name: item.userName,
      tel: item.userPhone,
      address: `${item.provinceName} ${item.cityName} ${item.regionName} ${item.detailAddress}`,
      isDefault: !!item.defaultFlag
    }
  })
})

// 新增地址
const onAdd = () => {
  router.push({ path: '/address-edit', query: { type: 'add', from: state.from } })
}

// 编辑地址
const onEdit = (item) => {
  router.push({ path: '/address-edit', query: { type: 'edit', addressId: item.id, from: state.from } })
}

// 选中地址 (仅在“生成订单”模式下有效)
const onSelect = (item) => {
  router.push({ path: 'create-order', query: { addressId: item.id, from: state.from } })
}
</script>


<style lang="less" scoped>
  @import '../common/style/mixin';
  .address-box {
    .address-item {
      .van-radio__icon {
        display: none;
      }
      margin-top: 44px;
      .van-address-list__bottom {
        bottom: 100px;
      }
    }
  }
</style>