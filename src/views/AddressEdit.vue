<template>
  <div class="address-edit-box">
    <s-header :name="state.type == 'add' ? '新增地址' : '编辑地址'"></s-header>

    <van-address-edit class="edit" :area-list="state.areaList" :address-info="state.addressInfo"
      :show-delete="state.type == 'edit'" show-set-default show-search-result :search-result="state.searchResult"
      :area-columns-placeholder="['请选择', '请选择', '请选择']" @save="onSave" @delete="onDelete" />

  </div>
</template>

<script setup>
import { reactive, onMounted } from 'vue'
import { useRoute, useRouter } from 'vue-router'
import { addAddress, editAddress, deleteAddress, getAddressDetail } from '@/service/address'
import { showToast } from 'vant'
import sHeader from '@/components/SimpleHeader.vue'
import { tdist } from '@/common/js/utils' // 稍后要在 utils.js 补上省市区数据

const route = useRoute()
const router = useRouter()

const state = reactive({
  areaList: {
    province_list: {
      110000: '北京市',
      120000: '天津市'
    },
    city_list: {
      110100: '北京市',
      120100: '天津市'
    },
    county_list: {
      110101: '东城区',
      110102: '西城区',
      120101: '和平区'
    }
  }, // 这里暂时写死一点数据，完整数据太大了
  searchResult: [],
  type: 'add',
  addressId: '',
  addressInfo: {}, // 编辑时回显的数据
  from: route.query.from
})

onMounted(async () => {
  const { type, addressId } = route.query
  state.type = type
  state.addressId = addressId
  
  if (type == 'edit') {
    const { data } = await getAddressDetail(addressId)
    // 转换后端数据为 Vant 组件需要的格式
    state.addressInfo = {
      id: data.addressId,
      name: data.userName,
      tel: data.userPhone,
      province: data.provinceName,
      city: data.cityName,
      county: data.regionName,
      addressDetail: data.detailAddress,
      areaCode: '', // 这里简化处理，不回显 areaCode 了，否则需要庞大的城市数据映射
      isDefault: !!data.defaultFlag
    }
  }
})

const onSave = async (content) => {
  const params = {
    userName: content.name,
    userPhone: content.tel,
    provinceName: content.province,
    cityName: content.city,
    regionName: content.county,
    detailAddress: content.addressDetail,
    defaultFlag: content.isDefault ? 1 : 0
  }
  
  if (state.type == 'edit') {
    params.addressId = state.addressId
    await editAddress(params)
  } else {
    await addAddress(params)
  }
  
  showToast('保存成功')
  setTimeout(() => {
    router.back()
  }, 1000)
}

const onDelete = async () => {
  await deleteAddress(state.addressId)
  showToast('删除成功')
  setTimeout(() => {
    router.back()
  }, 1000)
}


</script>



<style lang="less" scoped>
@import '../common/style/mixin';

.edit {
  .van-field__body {
    textarea {
      height: 26px !important;
    }
  }
}

.address-edit-box {
  margin-top: 44px;

  .van-address-edit {
    .van-button--danger {
      background: @primary;
      border-color: @primary;
    }

    .van-switch--on {
      background: @primary;
    }
  }
}
</style>