import Mock from 'mockjs';
console.log('mock is running');
//1.开启拦截
Mock.setup({
  timeout: '200-600' // 设置延迟响应，模拟网络延迟
})
//2.模拟登录接口
Mock.mock(/\/api\/v1\/user\/login/, 'post', (options) => {
  return {
    resultCode: 200,
    message: '登录成功',
    data: 'fake-token-jwt-12345678' // 这里返回一个假的 Token
  }
})
//3.模拟注册接口
Mock.mock(/\/api\/v1\/user\/register/, 'post', (options) => {
  return {
    resultCode: 200,
    message: '注册成功',
    data: null
  }
})
//4.模拟获取用户信息接口
Mock.mock(/\/api\/v1\/user\/info/, 'get', (options) => {
  return {
    resultCode: 200,
    data: {
      loginName: 'NewBeeUser',
      nickName: '前端新蜂',
      introduceSign: '随新所欲，蜂芒毕露',
      avatar: 'https://s.yezgea02.com/1604045825972/newbee-mall-vue3-app-logo.png'
    }
  }
})
//模拟退出登录
Mock.mock(/\/api\/v1\/user\/logout/, 'post', () => {
  return {
    resultCode: 200,
    message: '退出成功'
  }
})

Mock.mock(/\/api\/v1\/categories/, 'get', () => {
  return {
    resultCode: 200,
    message: 'SUCCESS',
    data: [
      {
        categoryId: 15,
        categoryLevel: 1,
        categoryName: '家电数码',
        secondLevelCategoryVOS: [
          {
            categoryId: 17,
            categoryLevel: 2,
            categoryName: '家电',
            thirdLevelCategoryVOS: [
              {
                categoryId: 20,
                categoryLevel: 3,
                categoryName: '扫地机器人',
                goodsCoverImg: 'https://s.yezgea02.com/1604041127880/cleaning-robot.png'
              },
              {
                categoryId: 21,
                categoryLevel: 3,
                categoryName: '空调',
                goodsCoverImg: 'https://s.yezgea02.com/1604041127880/air-conditioner.png'
              }
            ]
          }
        ]
      },
      {
        categoryId: 16,
        categoryLevel: 1,
        categoryName: '服饰穿搭',
        secondLevelCategoryVOS: []
      }
    ]
  }
})

// src/mock/index.js

// ... 之前的 login, register, info, categories 规则保持不变 ...

// 👇👇👇 新增：模拟首页数据 (轮播图、新品、推荐) 👇👇👇
Mock.mock(/\/api\/v1\/index-infos/, 'get', () => {
  return {
    resultCode: 200,
    message: 'SUCCESS',
    data: {
      // 1. 轮播图
      carousels: [
        { carouselUrl: 'https://s.yezgea02.com/1604041127880/1.jpg', redirectUrl: 'https://juejin.cn/book/6844733826191589390' },
        { carouselUrl: 'https://s.yezgea02.com/1604041127880/2.jpg', redirectUrl: 'https://juejin.cn/book/6844733826191589390' },
        { carouselUrl: 'https://s.yezgea02.com/1604041127880/3.jpg', redirectUrl: 'https://juejin.cn/book/6844733826191589390' }
      ],
      // 2. 新品上线
      newGoodses: [
        { goodsId: 101, goodsName: 'iPhone 14 Pro Max 256G', goodsCoverImg: 'https://s.yezgea02.com/1604041127880/iphone.jpg', sellingPrice: 9899 },
        { goodsId: 102, goodsName: '华为 Mate 50 Pro', goodsCoverImg: 'https://s.yezgea02.com/1604041127880/huawei.jpg', sellingPrice: 6799 },
        { goodsId: 103, goodsName: '小米 13 Ultra', goodsCoverImg: 'https://s.yezgea02.com/1604041127880/xiaomi.jpg', sellingPrice: 5999 },
        { goodsId: 104, goodsName: 'MacBook Pro M2', goodsCoverImg: 'https://s.yezgea02.com/1604041127880/macbook.jpg', sellingPrice: 14999 }
      ],
      // 3. 热门商品
      hotGoodses: [
        { goodsId: 105, goodsName: '戴森吹风机', goodsCoverImg: 'https://s.yezgea02.com/1604041127880/dyson.jpg', sellingPrice: 2990 },
        { goodsId: 106, goodsName: 'AirPods Pro 2', goodsCoverImg: 'https://s.yezgea02.com/1604041127880/airpods.jpg', sellingPrice: 1899 }
      ],
      // 4. 推荐商品
      recommendGoodses: [
        { goodsId: 107, goodsName: '索尼 WH-1000XM5', goodsCoverImg: 'https://s.yezgea02.com/1604041127880/sony.jpg', sellingPrice: 2499 },
        { goodsId: 108, goodsName: 'Switch OLED', goodsCoverImg: 'https://s.yezgea02.com/1604041127880/switch.jpg', sellingPrice: 2099 }
      ]
    }
  }
})
// 模拟商品详情接口 (匹配 /api/v1/goods/detail/任意数字)
Mock.mock(/\/api\/v1\/goods\/detail\/.+/, 'get', () => {
  return {
    resultCode: 200,
    data: {
      goodsId: 101,
      goodsName: 'iPhone 14 Pro Max 256G',
      goodsIntro: 'A16仿生芯片，4800万像素主摄',
      goodsCoverImg: 'https://s.yezgea02.com/1604041127880/iphone.jpg',
      sellingPrice: 9899,
      goodsDetailContent: '<img src="https://s.yezgea02.com/1604041127880/iphone.jpg"/>', // 详情图
      goodsCarouselList: [
        'https://s.yezgea02.com/1604041127880/iphone.jpg',
        'https://s.yezgea02.com/1604041127880/iphone.jpg'
      ]
    }
  }
})

Mock.mock(/\/api\/v1\/shop-cart/, 'get', () => {
  return {
    resultCode: 200,
    data: [
      {
        cartItemId: 1,
        goodsId: 101,
        goodsCount: 1,
        goodsName: 'iPhone 14 Pro Max 256G',
        goodsCoverImg: 'https://s.yezgea02.com/1604041127880/iphone.jpg',
        sellingPrice: 9899
      },
      {
        cartItemId: 2,
        goodsId: 102,
        goodsCount: 2,
        goodsName: '华为 Mate 50 Pro',
        goodsCoverImg: 'https://s.yezgea02.com/1604041127880/huawei.jpg',
        sellingPrice: 6799
      }
    ]
  }
})

// 模拟修改购物车商品数量 
Mock.mock(/\/api\/v1\/shop-cart/, 'put', () => {
  return { resultCode: 200, message: '修改成功' }
})

// 模拟删除购物车商品 
Mock.mock(/\/api\/v1\/shop-cart\/.+/, 'delete', () => {
  return { resultCode: 200, message: '删除成功' }
})

//  模拟地址列表
let addressList = [
  {
    addressId: 1001,
    userName: '新蜂',
    userPhone: '13812345678',
    provinceName: '浙江省',
    cityName: '杭州市',
    regionName: '滨江区',
    detailAddress: '阿里巴巴新大楼',
    defaultFlag: 1
  },
  {
    addressId: 1002,
    userName: '测试号',
    userPhone: '15088889999',
    provinceName: '上海市',
    cityName: '浦东新区',
    regionName: '张江镇',
    detailAddress: '人工智能岛',
    defaultFlag: 0
  }
]


Mock.mock(/\/api\/v1\/address$/, 'get', () => {
  return {
    resultCode: 200,
    data: addressList
  }
})

// 模拟地址详情
Mock.mock(/\/api\/v1\/address\/.+/, 'get', () => {
  return {
    resultCode: 200,
    data: {
      addressId: 1001,
      userName: 'user1',
      userPhone: '13812345678',
      provinceName: '浙江省',
      cityName: '杭州市',
      regionName: '滨江区',
      detailAddress: '阿里巴巴新大楼',
      defaultFlag: 1
    }
  }
})

// 地址接口- 新增地址
Mock.mock(/\/api\/v1\/address$/, 'post', (config) => { 
  const body = JSON.parse(config.body);
  const newAddress = {
    addressId: Math.floor(Math.random() * 100000) + 1000, // 随机生成一个 ID
    userName: body.userName,
    userPhone: body.userPhone,
    provinceName: body.provinceName,
    cityName: body.cityName,
    regionName: body.regionName,
    detailAddress: body.detailAddress,
    defaultFlag: body.defaultFlag
  }
  // 如果新地址是默认地址，把其他的都变成非默认
  if (newAddress.defaultFlag === 1) {
    addressList.forEach(item => item.defaultFlag = 0)
  }
  addressList.push(newAddress) // 存入内存！
  return { resultCode: 200, message: '添加成功' }
})


//  编辑地址接口 (找到对应的 ID 改掉它)
Mock.mock(/\/api\/v1\/address$/, 'put', (config) => {
  const body = JSON.parse(config.body)
  const editId = body.addressId
  addressList.forEach(item => {
    if (item.addressId == editId) {
      item.userName = body.userName
      item.userPhone = body.userPhone
      item.provinceName = body.provinceName
      item.cityName = body.cityName
      item.regionName = body.regionName
      item.detailAddress = body.detailAddress
      item.defaultFlag = body.defaultFlag
    }
  })
  return { resultCode: 200, message: '修改成功' }
})

// 删除地址接口 (从数组里剔除)
Mock.mock(/\/api\/v1\/address\/.+/, 'delete', (config) => {
  // 从 url 里提取 ID
  const deleteId = config.url.split('/').pop()
  // 过滤掉这个 ID 的数据
  addressList = addressList.filter(item => item.addressId != deleteId)
  return { resultCode: 200, message: '删除成功' }
})


// 模拟获取默认地址 (为了让生成订单页自动显示一个地址)
Mock.mock(/\/api\/v1\/address\/default/, 'get', () => {
  return {
    resultCode: 200,
    data: {
      addressId: 1001,
      userName: '新蜂',
      userPhone: '13812345678',
      provinceName: '浙江省',
      cityName: '杭州市',
      regionName: '滨江区',
      detailAddress: '默认收货地址',
      defaultFlag: 1
    }
  }
})

// 模拟生成订单 (返回一个随机订单号)
Mock.mock(/\/api\/v1\/saveOrder/, 'post', () => {
  return {
    resultCode: 200,
    message: 'SUCCESS',
    data: 'ORDER_20250101_888888' // 假订单号
  }
})

//  模拟支付成功
Mock.mock(/\/api\/v1\/paySuccess/, 'get', () => {
  return {
    resultCode: 200,
    message: 'SUCCESS'
  }
})

// 模拟订单列表 (包含不同状态的数据)
Mock.mock(/\/api\/v1\/order/, 'get', (config) => {
  // 简单模拟：不管查什么状态，都返回这几条
  return {
    resultCode: 200,
    data: {
      list: [
        {
          orderNo: 'ORDER_20250101_888888',
          totalPrice: 16698,
          orderStatus: 0, // 0: 待支付
          orderStatusString: '待支付',
          createTime: '2025-01-01 12:00:00',
          orderItemVOS: [{ goodsName: 'iPhone 14 Pro Max', goodsCount: 1, sellingPrice: 9899, goodsCoverImg: 'https://s.yezgea02.com/1604041127880/iphone.jpg' }]
        },
        {
          orderNo: 'ORDER_20250102_666666',
          totalPrice: 2999,
          orderStatus: 3, // 3: 交易成功
          orderStatusString: '交易成功',
          createTime: '2025-01-02 14:00:00',
          orderItemVOS: [{ goodsName: '扫地机器人', goodsCount: 1, sellingPrice: 2999, goodsCoverImg: 'https://s.yezgea02.com/1604041127880/cleaning-robot.png' }]
        }
      ],
      totalPage: 1
    }
  }
})

// 模拟订单详情
Mock.mock(/\/api\/v1\/order\/.+/, 'get', () => {
  return {
    resultCode: 200,
    data: {
      orderNo: 'ORDER_20250101_888888',
      totalPrice: 16698,
      orderStatus: 0,
      orderStatusString: '待支付',
      createTime: '2025-01-01 12:00:00',
      orderItemVOS: [
         { goodsName: 'iPhone 14 Pro Max', goodsCount: 1, sellingPrice: 9899, goodsCoverImg: 'https://s.yezgea02.com/1604041127880/iphone.jpg' },
         { goodsName: '华为 Mate 50', goodsCount: 1, sellingPrice: 6799, goodsCoverImg: 'https://s.yezgea02.com/1604041127880/huawei.jpg' }
      ]
    }
  }
})

//模拟取消订单
Mock.mock(/\/api\/v1\/order\/.+\/cancel/, 'put', () => {
  return { resultCode: 200, message: '取消成功' }
})