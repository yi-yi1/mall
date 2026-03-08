<!-- 验证码 -->
<template>
  <div class="img-verify">
    <canvas ref="verify" :width="width" :height="height" @click="handleDraw"></canvas>
  </div>
</template>

<script setup>
import { ref, reactive, onMounted } from 'vue'

const verify = ref(null)
const state = reactive({
  pool: 'ABCDEFGHIJKLMNOPQRSTUVWXYZ1234567890', // 随机字符池
  width: 120,
  height: 40,
  imgCode: ''
})

// 1. 生成随机数
const randomNum = (min, max) => {
  return parseInt(Math.random() * (max - min) + min)
}
// 2. 生成随机颜色
const randomColor = (min, max) => {
  const r = randomNum(min, max)
  const g = randomNum(min, max)
  const b = randomNum(min, max)
  return `rgb(${r},${g},${b})`
}
// 3. 绘制图片
const draw = () => {
  const ctx = verify.value.getContext('2d')
  ctx.fillStyle = randomColor(180, 230)
  ctx.fillRect(0, 0, state.width, state.height)
  
  let imgCode = ''
  for (let i = 0; i < 4; i++) {
    const text = state.pool[randomNum(0, state.pool.length)]
    imgCode += text
    const fontSize = randomNum(18, 40)
    const deg = randomNum(-30, 30)
    ctx.font = fontSize + 'px Simhei'
    ctx.textBaseline = 'top'
    ctx.fillStyle = randomColor(80, 150)
    ctx.save()
    ctx.translate(30 * i + 15, 15)
    ctx.rotate((deg * Math.PI) / 180)
    ctx.fillText(text, -15 + 5, -15)
    ctx.restore()
  }
  state.imgCode = imgCode
}

const handleDraw = () => {
  draw()
}

onMounted(() => {
  draw()
})

defineExpose({ state, handleDraw }) // 把 state 和 handleDraw 暴露出去，让父组件能拿到当前的验证码和重新绘制的方法
</script>
<style>
/* 简单的样式 */
.img-verify canvas {
  cursor: pointer;
}
</style>