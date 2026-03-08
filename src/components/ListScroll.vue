<template>
  <div ref="wrapper" class="scroll-wrapper">
    <slot></slot>
  </div>
</template>

<script>
import BScroll from 'better-scroll' // 引入核心滚动库

export default {
  props: {
    // 接收父组件传来的数据，当数据变化时，需要通知滚动条刷新
    scrollData: {
      type: Array,
      default: null
    }
  },
  mounted() {
    // nextTick 意思是：等网页的 HTML 元素全都画好了，再执行里面的代码
    // 因为 better-scroll 需要计算 DOM 元素的高度，如果元素还没画好就计算，会出错
    this.$nextTick(() => {
      this.initScroll()
    })
  },
  methods: {
    initScroll() {
      // 初始化 better-scroll 实例
      // this.$refs.wrapper 就是上面那个 <div ref="wrapper">
      this.bs = new BScroll(this.$refs.wrapper, {
        probeType: 3, // 开启深度监听滚动位置
        click: true   // 允许列表内的点击事件（否则手机上点不动）
      })
    } 
  }
}
</script>

<style lang="less" scoped>
  .scroll-wrapper {
    width: 100%;
    height: 100%;
    overflow: hidden; // 隐藏超出的部分，交给 better-scroll 处理
    overflow-y: scroll;
    touch-action: pan-y; // 允许浏览器处理垂直滚动
  }
</style>