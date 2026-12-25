<script setup>
import { ref } from 'vue'
import { FREE_SHIPPING_LIMIT, useShopStore } from '../stores/shop'
import { formatPrice } from '../data/products'
import ProductImage from '../components/ProductImage.vue'

const shop = useShopStore()
const ordered = ref(false)

function checkout() {
  shop.clearCart()
  ordered.value = true
}
</script>

<template>
  <div class="container section">
    <h1 class="page-title">Sepetim</h1>

    <div v-if="ordered" class="notice">
      <h2>Siparişin alındı 🎉</h2>
      <p>Bu bir demo projedir, gerçek bir sipariş oluşturulmadı.</p>
      <RouterLink to="/urunler" class="btn">Alışverişe Devam Et</RouterLink>
    </div>

    <p v-else-if="!shop.cartItems.length" class="empty">
      Sepetin boş. <RouterLink to="/urunler">Ürünlere göz at</RouterLink>
    </p>

    <div v-else class="cart-layout">
      <div class="cart-list">
        <div
          v-for="item in shop.cartItems"
          :key="`${item.id}-${item.size}-${item.color}`"
          class="cart-item"
        >
          <ProductImage :product="item.product" class="cart-thumb" />
          <div class="cart-info">
            <RouterLink :to="{ name: 'product', params: { id: item.id } }">{{ item.product.name }}</RouterLink>
            <small>{{ item.color }} · {{ item.size }}</small>
            <div class="qty">
              <button @click="shop.changeQty(item, -1)">−</button>
              <span>{{ item.qty }}</span>
              <button @click="shop.changeQty(item, 1)">+</button>
            </div>
          </div>
          <div class="cart-side">
            <strong>{{ formatPrice(item.product.price * item.qty) }}</strong>
            <button class="remove" @click="shop.removeFromCart(item)">Kaldır</button>
          </div>
        </div>
      </div>

      <aside class="summary">
        <h3>Sipariş Özeti</h3>
        <div class="row"><span>Ara toplam</span><span>{{ formatPrice(shop.subtotal) }}</span></div>
        <div class="row">
          <span>Kargo</span>
          <span>{{ shop.shipping ? formatPrice(shop.shipping) : 'Ücretsiz' }}</span>
        </div>
        <p v-if="shop.shipping" class="hint">
          {{ formatPrice(FREE_SHIPPING_LIMIT - shop.subtotal) }} daha ekle, kargo bedava olsun.
        </p>
        <div class="row total"><span>Toplam</span><span>{{ formatPrice(shop.total) }}</span></div>
        <button class="btn block" @click="checkout">Siparişi Tamamla</button>
      </aside>
    </div>
  </div>
</template>
