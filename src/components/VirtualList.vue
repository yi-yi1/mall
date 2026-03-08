<template>
  <div class="virtual-list-container" ref="containerRef" @scroll="handleScroll">
    <div class="virtual-list-phantom" :style="{ height: totalHeight + 'px' }"></div>
    <div class="virtual-list-content" :style="{ transform: `translateY(${offsetY}px)` }">
      <div 
        v-for="item in visibleData" 
        :key="item.orderNo || item.id" 
        class="virtual-list-item"
        :style="{ height: itemHeight + 'px' }"
      >
        <slot :item="item"></slot>
      </div>
    </div>
  </div>
</template>

<script setup>
import { ref, computed, onMounted } from 'vue'

const props = defineProps({
  listData: { type: Array, default: () => [] },
  itemHeight: { type: Number, default: 230 }, // 订单卡片的预估高度
})

const emit = defineEmits(['loadMore']) // 抛出触底事件

const containerRef = ref(null)
const screenHeight = ref(0)
const startIndex = ref(0)
const offsetY = ref(0)

const totalHeight = computed(() => props.listData.length * props.itemHeight)
const visibleCount = computed(() => Math.ceil(screenHeight.value / props.itemHeight))
const endIndex = computed(() => startIndex.value + visibleCount.value)
const visibleData = computed(() => {
  return props.listData.slice(startIndex.value, Math.min(endIndex.value + 1, props.listData.length))
})

onMounted(() => {
  screenHeight.value = containerRef.value.clientHeight
})

let isInvoking = false // 防止重复触发加载

const handleScroll = () => {
  const scrollTop = containerRef.value.scrollTop
  const scrollHeight = containerRef.value.scrollHeight
  const clientHeight = containerRef.value.clientHeight

  startIndex.value = Math.floor(scrollTop / props.itemHeight)
  offsetY.value = scrollTop - (scrollTop % props.itemHeight)

  // 核心：判断是否触底 (距离底部不足 50px 时触发加载更多)
  if (scrollHeight - scrollTop - clientHeight < 50 && !isInvoking) {
    isInvoking = true
    emit('loadMore')
    // 给接口一点缓冲时间，防止一瞬间触发几百次
    setTimeout(() => { isInvoking = false }, 500)
  }
}
</script>

<style scoped>
.virtual-list-container {
  height: 100%;
  overflow-y: auto;
  position: relative;
  -webkit-overflow-scrolling: touch;
}
.virtual-list-phantom {
  position: absolute;
  left: 0;
  top: 0;
  right: 0;
  z-index: -1;
}
.virtual-list-content {
  position: absolute;
  left: 0;
  top: 0;
  right: 0;
}
/* 移除了原本的 border-bottom，让父组件 Order.vue 去控制样式 */
.virtual-list-item {
  box-sizing: border-box;
  overflow: hidden; /* 防止内容超出预估高度 */
}
</style>