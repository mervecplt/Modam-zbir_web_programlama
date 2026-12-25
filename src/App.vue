<script setup>
import AppHeader from './components/AppHeader.vue'
import AppFooter from './components/AppFooter.vue'
import { useShopStore } from './stores/shop'

const shop = useShopStore()
</script>

<template>
  <div class="announce">Kış indirimi başladı · 1000 TL ve üzeri alışverişlerde kargo ücretsiz</div>
  <AppHeader />
  <main>
    <RouterView v-slot="{ Component }">
      <Transition name="fade" mode="out-in">
        <component :is="Component" />
      </Transition>
    </RouterView>
  </main>
  <AppFooter />
  <Transition name="toast">
    <div v-if="shop.toast" class="toast">{{ shop.toast }}</div>
  </Transition>
</template>
