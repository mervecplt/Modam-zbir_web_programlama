<script setup>
import { computed } from 'vue'
import { categories, categoryIcons, products } from '../data/products'
import ProductCard from '../components/ProductCard.vue'

const newArrivals = computed(() => products.filter((p) => p.isNew).slice(0, 4))
const onSale = computed(() => products.filter((p) => p.oldPrice).slice(0, 4))
</script>

<template>
  <section class="hero">
    <div class="container hero-inner">
      <p class="eyebrow">Yeni Sezon</p>
      <h1>Kışın en şık<br />halini keşfet</h1>
      <p class="hero-text">Sıcacık triko, zarif paltolar ve gün boyu rahat kombinler seni bekliyor.</p>
      <RouterLink to="/urunler" class="btn">Alışverişe Başla</RouterLink>
    </div>
  </section>

  <section class="container section">
    <h2 class="section-title">Kategoriler</h2>
    <div class="category-grid">
      <RouterLink
        v-for="c in categories"
        :key="c"
        :to="{ name: 'products', query: { kategori: c } }"
        class="category-card"
      >
        <span class="category-icon">{{ categoryIcons[c] }}</span>
        {{ c }}
      </RouterLink>
    </div>
  </section>

  <section class="container section">
    <div class="section-head">
      <h2 class="section-title">Yeni Gelenler</h2>
      <RouterLink to="/urunler" class="link">Tümünü gör →</RouterLink>
    </div>
    <div class="grid">
      <ProductCard v-for="p in newArrivals" :key="p.id" :product="p" />
    </div>
  </section>

  <section class="banner">
    <div class="container">
      <h2>Sezon Sonu Fırsatları</h2>
      <p>Seçili ürünlerde kaçırılmayacak indirimler.</p>
    </div>
  </section>

  <section class="container section">
    <h2 class="section-title">İndirimdekiler</h2>
    <div class="grid">
      <ProductCard v-for="p in onSale" :key="p.id" :product="p" />
    </div>
  </section>

  <section class="container section perks">
    <div><strong>🚚 Ücretsiz Kargo</strong><span>1000 TL üzeri siparişlerde</span></div>
    <div><strong>↩ Kolay İade</strong><span>14 gün içinde koşulsuz</span></div>
    <div><strong>🔒 Güvenli Ödeme</strong><span>Tüm kartlarla taksit imkanı</span></div>
  </section>
</template>
