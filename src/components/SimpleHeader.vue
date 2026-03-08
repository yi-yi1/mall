<!-- 头部组件 -->

<template>
  <header class="simple-header van-hairline--bottom">
    <i class="iconfont icon-fanhui" @click="goBack"></i>
    <div>{{props.name }}</div>
    <i class="iconfont icon-more"></i>
  </header>
  <div class="block" ></div>
</template>

<script setup>
  import { useRouter } from 'vue-router'
  //接收来自父组件的name 标题和back 路径属性
  const props = defineProps({
    name: {
      type: String,
      default: ''
    },
    back: {
      type: String,
      default: ''
    }
  })
  const router = useRouter()
  const goBack =() => {
    if(!props.back){
      router.go(-1);// 如果没传路径，就利用浏览器历史返回上一页
    }else{
      router.push({path: props.back});
    }

  }
</script>

<style lang="less" scoped>
  @import '../common/style/mixin';
  .simple-header {
    position: fixed;
    top: 0;
    left: 0;
    z-index: 10000;
    .fj(); // 使用 mixin.less 里的 flex 布局
    .wh(100%, 44px); // 高度 44px
    line-height: 44px;
    padding: 0 10px;
    .boxSizing();
    color: #252525;
    background: #fff;
    .simple-header-name {
      font-size: 14px;
    }
  }
  .block {
    height: 44px;
  }
</style>