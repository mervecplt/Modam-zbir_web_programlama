<script setup>
import { computed, ref, watch } from 'vue'
import { getProduct, formatPrice, products } from '../data/products'
import { useShopStore } from '../stores/shop'
import ProductImage from '../components/ProductImage.vue'
import ProductCard from '../components/ProductCard.vue'

const props = defineProps({ id: { type: String, required: true } })
const shop = useShopStore()

const product = computed(() => getProduct(props.id))
const selectedColor = ref(null)
const selectedSize = ref('')
const warning = ref('')

watch(
  product,
  (p) => {
    selectedColor.value = p ? p.colors[0] : null
    selectedSize.value = p && p.sizes.length === 1 ? p.sizes[0] : ''
    warning.value = ''
  },
  { immediate: true }
)

const related = computed(() =>
  product.value ? products.filter((p) => p.category === product.value.category && p.id !== product.value.id).slice(0, 4) : []
)

function add() {
  if (!selectedSize.value) {
    warning.value = 'Lütfen bir beden seçin.'
    return
  }
  warning.value = ''
  shop.addToCart(product.value.id, selectedSize.value, selectedColor.value.name)
}
</script>

<template>
  <div v-if="product" class="container section">
    <nav class="crumbs">
      <RouterLink to="/">Ana Sayfa</RouterLink> /
      <RouterLink :to="{ name: 'products', query: { kategori: product.category } }">{{ product.category }}</RouterLink> /
      {{ product.name }}
    </nav>

    <div class="detail">
      <ProductImage :product="product" :color-hex="selectedColor.hex" class="detail-image" />

      <div class="detail-info">
        <h1>{{ product.name }}</h1>
        <div class="price big">
          <span v-if="product.oldPrice" class="old">{{ formatPrice(product.oldPrice) }}</span>
          <strong>{{ formatPrice(product.price) }}</strong>
        </div>
        <p class="desc">{{ product.description }}</p>

        <h4>Renk: {{ selectedColor.name }}</h4>
        <div class="swatches large">
          <button
            v-for="c in product.colors"
            :key="c.name"
            class="swatch"
            :class="{ on: selectedColor.name === c.name }"
            :style="{ background: c.hex }"
            :title="c.name"
            @click="selectedColor = c"
          />
        </div>

        <h4>Beden</h4>
        <div class="sizes">
          <button
            v-for="s in product.sizes"
            :key="s"
            class="size"
            :class="{ on: selectedSize === s }"
            @click="selectedSize = s"
          >
            {{ s }}
          </button>
        </div>
        <p v-if="warning" class="warn">{{ warning }}</p>

        <div class="detail-actions">
          <button class="btn" @click="add">Sepete Ekle</button>
          <button class="btn outline" @click="shop.toggleFavorite(product.id)">
            {{ shop.isFavorite(product.id) ? '♥ Favorilerde' : '♡ Favorilere Ekle' }}
          </button>
        </div>
      </div>
    </div>

    <section v-if="related.length" class="section">
      <h2 class="section-title">Benzer Ürünler</h2>
      <div class="grid">
        <ProductCard v-for="p in related" :key="p.id" :product="p" />
      </div>
    </section>
  </div>

  <div v-else class="container section">
    <p class="empty">Ürün bulunamadı. <RouterLink to="/urunler">Ürünlere dön</RouterLink></p>
  </div>
</template>
