<script setup>
import { formatPrice } from '../data/products'
import { useShopStore } from '../stores/shop'
import ProductImage from './ProductImage.vue'

defineProps({ product: { type: Object, required: true } })
const shop = useShopStore()
</script>

<template>
  <article class="card">
    <div class="card-media">
      <RouterLink :to="{ name: 'product', params: { id: product.id } }">
        <ProductImage :product="product" />
      </RouterLink>
      <span v-if="product.isNew" class="tag">Yeni</span>
      <span v-else-if="product.oldPrice" class="tag sale">İndirim</span>
      <button
        class="fav"
        :class="{ active: shop.isFavorite(product.id) }"
        aria-label="Favorilere ekle"
        @click="shop.toggleFavorite(product.id)"
      >
        {{ shop.isFavorite(product.id) ? '♥' : '♡' }}
      </button>
    </div>
    <div class="card-body">
      <RouterLink :to="{ name: 'product', params: { id: product.id } }" class="card-title">
        {{ product.name }}
      </RouterLink>
      <div class="swatches">
        <span v-for="c in product.colors" :key="c.name" class="swatch" :style="{ background: c.hex }" :title="c.name" />
      </div>
      <div class="price">
        <span v-if="product.oldPrice" class="old">{{ formatPrice(product.oldPrice) }}</span>
        <strong>{{ formatPrice(product.price) }}</strong>
      </div>
    </div>
  </article>
</template>
