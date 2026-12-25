<script setup>
import { computed, ref } from 'vue'
import { useRoute, useRouter } from 'vue-router'
import { categories, products } from '../data/products'
import ProductCard from '../components/ProductCard.vue'

const route = useRoute()
const router = useRouter()

const sort = ref('default')
const maxPrice = ref(3000)
const onlySale = ref(false)

const activeCategory = computed(() => route.query.kategori || '')
const searchText = computed(() => (route.query.q || '').toString().toLowerCase())

const filtered = computed(() => {
  let list = products.filter((p) => {
    if (activeCategory.value && p.category !== activeCategory.value) return false
    if (searchText.value && !p.name.toLowerCase().includes(searchText.value)) return false
    if (p.price > maxPrice.value) return false
    if (onlySale.value && !p.oldPrice) return false
    return true
  })
  if (sort.value === 'asc') list = [...list].sort((a, b) => a.price - b.price)
  if (sort.value === 'desc') list = [...list].sort((a, b) => b.price - a.price)
  if (sort.value === 'new') list = [...list].sort((a, b) => Number(b.isNew) - Number(a.isNew))
  return list
})

function setCategory(c) {
  router.push({ name: 'products', query: { ...route.query, kategori: c || undefined } })
}
</script>

<template>
  <div class="container section">
    <h1 class="page-title">
      {{ activeCategory || 'Tüm Ürünler' }}
      <small v-if="searchText">"{{ route.query.q }}" için sonuçlar</small>
    </h1>

    <div class="shop-layout">
      <aside class="filters">
        <h3>Kategori</h3>
        <button class="filter-link" :class="{ on: !activeCategory }" @click="setCategory('')">Tümü</button>
        <button
          v-for="c in categories"
          :key="c"
          class="filter-link"
          :class="{ on: activeCategory === c }"
          @click="setCategory(c)"
        >
          {{ c }}
        </button>

        <h3>Fiyat (en çok {{ maxPrice }} TL)</h3>
        <input v-model.number="maxPrice" type="range" min="300" max="3000" step="50" />

        <label class="check"><input v-model="onlySale" type="checkbox" /> Sadece indirimdekiler</label>
      </aside>

      <div>
        <div class="toolbar">
          <span>{{ filtered.length }} ürün</span>
          <select v-model="sort">
            <option value="default">Önerilen sıralama</option>
            <option value="new">Yeni gelenler</option>
            <option value="asc">Fiyat: Düşükten yükseğe</option>
            <option value="desc">Fiyat: Yüksekten düşüğe</option>
          </select>
        </div>

        <div v-if="filtered.length" class="grid">
          <ProductCard v-for="p in filtered" :key="p.id" :product="p" />
        </div>
        <p v-else class="empty">Aramanıza uygun ürün bulunamadı.</p>
      </div>
    </div>
  </div>
</template>
