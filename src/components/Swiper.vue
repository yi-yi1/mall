<!-- 轮播图组件 -->
<template>
  <van-swipe class="my-swipe" :autoplay="3000" indicator-color="#1baeae">
    <van-swipe-item v-for="(item, index) in list" :key="index">
      <img :src="item.carouselUrl" alt="" @click="goTo(item.redirectUrl)">
    </van-swipe-item>
  </van-swipe>
</template>

<script setup>

  // 接收父组件传递的轮播图数据
  defineProps({
    list: Array
  })

  const goTo = (url) => {
    window.open(url)
  }
</script>

<style lang="less" scoped>
.my-swipe {
  img {
    width: 100%;
    height: 100%;
  }
}
</style>