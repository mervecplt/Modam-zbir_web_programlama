import { createRouter, createWebHashHistory } from 'vue-router'
import HomeView from '../views/HomeView.vue'
import ProductsView from '../views/ProductsView.vue'
import ProductDetailView from '../views/ProductDetailView.vue'
import CartView from '../views/CartView.vue'
import FavoritesView from '../views/FavoritesView.vue'

export default createRouter({
  history: createWebHashHistory(),
  routes: [
    { path: '/', name: 'home', component: HomeView },
    { path: '/urunler', name: 'products', component: ProductsView },
    { path: '/urun/:id', name: 'product', component: ProductDetailView, props: true },
    { path: '/sepet', name: 'cart', component: CartView },
    { path: '/favoriler', name: 'favorites', component: FavoritesView }
  ],
  scrollBehavior: () => ({ top: 0 })
})
