import tracker from '@/utils/tracker'

export default {
  // 当被绑定的元素挂载到 DOM 上时执行
  mounted(el, binding) {
    // binding.value 就是传入的埋点参数
    const params = binding.value || {};

    // 给该 DOM 元素绑定点击事件
    el.addEventListener('click', () => {
      // 触发埋点上报
      tracker.send({
        eventType: 'click',
        eventId: params.eventId || 'unknown_click',
        eventDesc: params.eventDesc || '',
        ...params // 合并其他自定义参数
      });
    }, false);
  },
  // 元素卸载时清理事件，防止内存泄漏
  unmounted(el) {
    el.removeEventListener('click', () => {});
  }
}