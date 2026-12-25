import { defineStore } from 'pinia'
import { computed, ref, watch } from 'vue'
import { getProduct } from '../data/products'

const load = (key, fallback) => {
  try {
    return JSON.parse(localStorage.getItem(key)) ?? fallback
  } catch {
    return fallback
  }
}

export const FREE_SHIPPING_LIMIT = 1000

export const useShopStore = defineStore('shop', () => {
  const cart = ref(load('bn-cart', []))
  const favorites = ref(load('bn-favs', []))
  const toast = ref('')
  let toastTimer

  watch(cart, (v) => localStorage.setItem('bn-cart', JSON.stringify(v)), { deep: true })
  watch(favorites, (v) => localStorage.setItem('bn-favs', JSON.stringify(v)), { deep: true })

  function notify(message) {
    toast.value = message
    clearTimeout(toastTimer)
    toastTimer = setTimeout(() => (toast.value = ''), 2200)
  }

  const cartItems = computed(() =>
    cart.value
      .map((item) => ({ ...item, product: getProduct(item.id) }))
      .filter((item) => item.product)
  )
  const cartCount = computed(() => cart.value.reduce((sum, i) => sum + i.qty, 0))
  const subtotal = computed(() => cartItems.value.reduce((sum, i) => sum + i.product.price * i.qty, 0))
  const shipping = computed(() => (subtotal.value === 0 || subtotal.value >= FREE_SHIPPING_LIMIT ? 0 : 49.9))
  const total = computed(() => subtotal.value + shipping.value)

  function addToCart(id, size, color) {
    const existing = cart.value.find((i) => i.id === id && i.size === size && i.color === color)
    if (existing) existing.qty++
    else cart.value.push({ id, size, color, qty: 1 })
    notify('Ürün sepete eklendi')
  }

  function changeQty(item, delta) {
    const target = cart.value.find((i) => i.id === item.id && i.size === item.size && i.color === item.color)
    if (!target) return
    target.qty += delta
    if (target.qty <= 0) removeFromCart(item)
  }

  function removeFromCart(item) {
    cart.value = cart.value.filter((i) => !(i.id === item.id && i.size === item.size && i.color === item.color))
  }

  function clearCart() {
    cart.value = []
  }

  const isFavorite = (id) => favorites.value.includes(id)

  function toggleFavorite(id) {
    if (isFavorite(id)) {
      favorites.value = favorites.value.filter((f) => f !== id)
      notify('Favorilerden çıkarıldı')
    } else {
      favorites.value.push(id)
      notify('Favorilere eklendi')
    }
  }

  return {
    cart, favorites, toast, cartItems, cartCount, subtotal, shipping, total,
    addToCart, changeQty, removeFromCart, clearCart, isFavorite, toggleFavorite, notify
  }
})
