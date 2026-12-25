<script setup>
import { ref } from 'vue'
import { useRouter } from 'vue-router'
import { categories } from '../data/products'
import { useShopStore } from '../stores/shop'

const shop = useShopStore()
const router = useRouter()
const query = ref('')
const menuOpen = ref(false)

function search() {
  router.push({ name: 'products', query: query.value.trim() ? { q: query.value.trim() } : {} })
  menuOpen.value = false
}
</script>

<template>
  <header class="header">
    <div class="container header-row">
      <button class="icon-btn burger" aria-label="Menü" @click="menuOpen = !menuOpen">☰</button>

      <RouterLink to="/" class="logo">Butik<span>Nova</span></RouterLink>

      <nav class="nav" :class="{ open: menuOpen }">
        <RouterLink :to="{ name: 'products' }" @click="menuOpen = false">Tüm Ürünler</RouterLink>
        <RouterLink
          v-for="c in categories"
          :key="c"
          :to="{ name: 'products', query: { kategori: c } }"
          @click="menuOpen = false"
        >
          {{ c }}
        </RouterLink>
      </nav>

      <form class="search" @submit.prevent="search">
        <input v-model="query" type="search" placeholder="Ürün ara..." />
      </form>

      <div class="header-actions">
        <RouterLink to="/favoriler" class="icon-btn" aria-label="Favoriler">
          ♡<span v-if="shop.favorites.length" class="badge">{{ shop.favorites.length }}</span>
        </RouterLink>
        <RouterLink to="/sepet" class="icon-btn" aria-label="Sepet">
          🛍<span v-if="shop.cartCount" class="badge">{{ shop.cartCount }}</span>
        </RouterLink>
      </div>
    </div>
  </header>
</template>
