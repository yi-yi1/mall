import { update } from 'js-md5'
import { defineStore } from 'pinia'
import { get } from 'vant/lib/utils'
import { ref, computed } from 'vue'
// import { getCart} from '@/service/cart'
export const useCartStore = defineStore('cart', () => {
  const count = ref(0) //购物车商品数量
  const updateCart = async () => {
  //   const { data} = await getCart()
  //   count.value = data.length
  }
  return { count, updateCart}
})