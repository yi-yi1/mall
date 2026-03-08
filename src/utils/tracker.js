// 读取全局环境变量，实现本地与云端分离
const TRACK_URL = import.meta.env.VITE_TRACK_API_URL;

class Tracker {
  constructor() {
    // 基础公共参数（每个埋点都会带上）
    this.commonData = {
      appId: 'mall-h5',
      os: this.getOS(),
      screen: `${window.screen.width}x${window.screen.height}`,
      timestamp: 0,
    }
  }

  // 获取简单的系统信息
  getOS() {
    const ua = navigator.userAgent;
    if (/android/i.test(ua)) return 'Android';
    if (/(iPhone|iPad|iPod|iOS)/i.test(ua)) return 'iOS';
    return 'PC/Other';
  }

  // 发送埋点数据的方法
  send(eventData) {
    const payload = {
      ...this.commonData,
      ...eventData,
      timestamp: new Date().getTime(), // 记录精确时间
      // 尝试获取用户ID (如果有的话)
      userId: localStorage.getItem('token') ? 'logged-user' : 'guest' 
    };

    console.log(`[埋点上报 - ${import.meta.env.MODE}环境]:`, payload);
// 如果是本地开发环境，直接 return，不发送真实网络请求！
    if (import.meta.env.MODE === 'development') {
      console.log('🚗 本地环境已拦截真实的埋点网络请求');
      return; 
    }
    // 实际项目中，推荐使用 sendBeacon 发送，不阻塞页面卸载
    if (navigator.sendBeacon) {
      const blob = new Blob([JSON.stringify(payload)], { type: 'application/json' });
      navigator.sendBeacon(TRACK_URL, blob);
    } else {
      // 降级方案：使用图片打点
      const img = new Image();
      const query = new URLSearchParams(payload).toString();
      img.src = `${TRACK_URL}?${query}`;
    }
  }
}

export default new Tracker();