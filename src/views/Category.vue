<template>
  <div class="categray">
    <div>
      <header class="category-header wrap van-hairline--bottom">
        <i class="iconfont icon-fanhui" @click="goHome"></i>
        <div class="header-search">
          <i class="iconfont icon-search"></i>
          <router-link tag="span" class="search-title" to="./product-list?from=category">全场50元起步</router-link>
        </div>
        <i class="iconfont icon-caidan"></i>
      </header>
      
      <div class="search-wrap" ref="searchWrap">
        
        <list-scroll :scroll-data="state.categoryData" class="nav-side-wrapper">
          <ul class="nav-side">
            <li
              v-for="item in state.categoryData"
              :key="item.categoryId"
              v-text="item.categoryName"
              :class="{'active' : state.currentIndex == item.categoryId}"
              @click="selectMenu(item.categoryId)"
            ></li>
          </ul>
        </list-scroll>

        <div class="search-content">
          <list-scroll :scroll-data="state.categoryData" >
            <div class="swiper-container">
              <div class="swiper-wrapper">
                <template v-for="(category, index) in state.categoryData">
                  
                  <div class="swiper-slide" v-if="state.currentIndex == category.categoryId" :key="index">
                    
                    <div class="category-list" v-for="(products, index) in category.secondLevelCategoryVOS" :key="index">
                      <p class="catogory-title">{{products.categoryName}}</p>
                      
                      <div class="product-item" v-for="(product, index) in products.thirdLevelCategoryVOS" :key="index" @click="selectProduct(product)">
                        <img src="//s.weituibao.com/1583591077131/%E5%88%86%E7%B1%BB.png" class="product-img"/>
                        <p v-text="product.categoryName" class="product-title"></p>
                      </div>
                    </div>

                  </div>
                </template>
              </div>
            </div>
          </list-scroll>
        </div>
      </div>
      
      <nav-bar></nav-bar>
    </div>
  </div>
</template>

<script setup>
import { reactive, onMounted, ref } from 'vue'
import { useRouter } from 'vue-router'
import navBar from '@/components/NavBar.vue' // 引入底部导航
import listScroll from '@/components/ListScroll.vue' // 引入刚才写的滚动组件
import { getCategory } from "@/service/good" // 引入 API
import { showLoadingToast, closeToast } from 'vant' // 引入 Vant 的加载提示

const router = useRouter()
// 定义一个 ref 变量，绑定到 template 里的 <div ref="searchWrap">
const searchWrap = ref(null)

const state = reactive({
  categoryData: [], // 存放从后端拿到的所有分类数据
  currentIndex: 15  // 当前选中的一级分类ID (默认给 15，因为测试数据里第一个ID是15)
})

onMounted(async () => {
  // 1. 动态计算高度：屏幕高度 - 底部导航栏高度(50) - 顶部搜索栏高度(50)
  // 这样能保证中间的滚动区域正好占满屏幕，不会出现双重滚动条
  let $screenHeight = document.documentElement.clientHeight
  searchWrap.value.style.height = $screenHeight - 100 + 'px'

  // 2. 显示加载中
  showLoadingToast('加载中...')
  
  // 3. 请求数据
  const { data } = await getCategory()
  closeToast()
  
  // 4. 将数据存入 state
  state.categoryData = data
})

const goHome = () => {
  router.push({ path: 'home' })
}

// 点击左侧菜单时触发
const selectMenu = (index) => {
  state.currentIndex = index // 修改当前选中的ID，页面会自动更新右侧内容
}

// 点击右侧具体的商品分类时触发
const selectProduct = (item) => {
  // 跳转到商品列表页，并通过 query 参数传递分类ID
  router.push({ path: '/product-list', query: { categoryId: item.categoryId } })
}
</script>

<style lang="less" scoped>
  @import '../common/style/mixin';
  
  .categray {
    .category-header {
      background: #fff;
      position: fixed;
      left: 0;
      top: 0;
      .fj(); // flex布局 两端对齐
      .wh(100%, 50px);
      line-height: 50px;
      padding: 0 15px;
      box-sizing: border-box;
      font-size: 15px;
      color: #656771;
      z-index: 10000;
      
      .header-search {
        display: flex;
        width: 80%;
        height: 20px;
        line-height: 20px;
        margin: 10px 0;
        padding: 5px 0;
        color: #232326;
        background: #F7F7F7;
        border-radius: 20px;
        .nbSearch {
          padding: 0 10px 0 20px;
          font-size: 17px;
        }
        .search-title {
          font-size: 12px;
          color: #666;
          line-height: 21px;
        }
      }
    }
  }

  .search-wrap {
    .fj();
    width: 100%;
    margin-top: 50px; // 留出顶部导航的高度
    background: #F8F8F8;
    
    // 左侧菜单样式
    .nav-side-wrapper {
      width: 28%;
      height: 100%;
      overflow: hidden;
      .nav-side {
        width: 100%;
        .boxSizing();
        background: #F8F8F8;
        li {
          width: 100%;
          height: 56px;
          text-align: center;
          line-height: 56px;
          font-size: 14px;
          // 选中状态的样式：左边有个绿色竖条，背景变白
          &.active {
            color: @primary;
            background: #fff;
          }
        }
      }
    }

    // 右侧内容样式
    .search-content {
      width: 72%;
      height: 100%;
      padding: 0 10px;
      background: #fff;
      overflow-y: scroll;
      .boxSizing();
      
      .swiper-container {
        width: 100%;
        .swiper-slide {
          width: 100%;
          .category-list {
            display: flex;
            flex-wrap: wrap; // 允许换行，实现宫格布局
            flex-shrink: 0;
            width: 100%;
            .catogory-title {
              width: 100%;
              font-size: 17px;
              font-weight: 500;
              padding: 20px 0;
            }
            .product-item {
              width: 33.3333%; // 每个商品占 1/3 宽度
              margin-bottom: 10px;
              text-align: center;
              font-size: 15px;
              .product-img {
                .wh(30px, 30px);
              }
            }
          }
        }
      }
    }
  }
</style>