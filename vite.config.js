// vite.config.js
import { fileURLToPath, URL } from 'node:url'
import { defineConfig } from 'vite'
import vue from '@vitejs/plugin-vue'
import Components from 'unplugin-vue-components/vite'
import { VantResolver } from 'unplugin-vue-components/resolvers'

export default defineConfig({
  plugins: [
    vue(),
    // 自动按需引入 Vant 组件
    Components({
      resolvers: [VantResolver()],
    }),
  ],
  resolve: {
    alias: {
      // 配置 @ 指向 src 目录
      '@': fileURLToPath(new URL('./src', import.meta.url))
    }
  },
  server: {
    port: 8080, // 设置开发服务器端口
    // 代理跨域
    proxy: {
      '/api': {
        target: 'http://backend-api-01.newbee.ltd', // 目标后台地址
        changeOrigin: true, // 允许跨域
        rewrite: (path) => path.replace(/^\/api/, '/api') // 路径重写（这里保持原样即可，因为后端接口本身就有 /api）
      }
    } 
}
})