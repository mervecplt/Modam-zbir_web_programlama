<script setup>
import { computed } from 'vue'
import { products } from '../data/products'
import { useShopStore } from '../stores/shop'
import ProductCard from '../components/ProductCard.vue'

const shop = useShopStore()
const favoriteProducts = computed(() => products.filter((p) => shop.favorites.includes(p.id)))
</script>

<template>
  <div class="container section">
    <h1 class="page-title">Favorilerim</h1>
    <div v-if="favoriteProducts.length" class="grid">
      <ProductCard v-for="p in favoriteProducts" :key="p.id" :product="p" />
    </div>
    <p v-else class="empty">
      Henüz favori ürünün yok. <RouterLink to="/urunler">Ürünleri keşfet</RouterLink>
    </p>
  </div>
</template>
