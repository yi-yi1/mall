// postcss.config.cjs
module.exports = {
  plugins: {
    'postcss-pxtorem': {
      rootValue: 37.5, // Vant 官方的设计稿基准是 37.5
      propList: ['*'], // 所有属性都转换
      selectorBlackList: ['.norem'] // 过滤掉 .norem- 开头的 class，不进行转换
    }
  }
}