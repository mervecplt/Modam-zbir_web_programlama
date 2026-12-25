<script setup>
import { computed } from 'vue'
import { categoryIcons } from '../data/products'

const props = defineProps({
  product: { type: Object, required: true },
  colorHex: { type: String, default: '' }
})

const base = computed(() => props.colorHex || props.product.colors[0].hex)
const icon = computed(() => categoryIcons[props.product.category] || '👗')
</script>

<template>
  <div class="product-image" :style="{ background: `linear-gradient(160deg, ${base}, ${base}99 60%, #ffffff55)` }">
    <span class="product-icon">{{ icon }}</span>
  </div>
</template>
