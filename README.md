# Butik Nova

Vue 3 ile hazırlanmış örnek bir kadın giyim e-ticaret arayüzü (ders projesi).

## Teknolojiler
- Vue 3 (Composition API, `<script setup>`)
- Vue Router 4 (hash modu)
- Pinia (sepet ve favoriler, localStorage ile kalıcı)
- Vite

## Çalıştırma
```bash
npm install
npm run dev
```
Tarayıcıda `http://localhost:5173` adresini açın.

## Özellikler
- Ana sayfa: hero alanı, kategori kartları, yeni gelenler, indirimdekiler
- Ürün listesi: kategori, fiyat aralığı, indirim filtresi, sıralama ve arama
- Ürün detay: renk ve beden seçimi, sepete ekleme, benzer ürünler
- Sepet: adet değiştirme, silme, ücretsiz kargo hesaplama
- Favoriler
- Mobil uyumlu tasarım

## Klasör yapısı
```
src/
  components/   AppHeader, AppFooter, ProductCard, ProductImage
  views/        HomeView, ProductsView, ProductDetailView, CartView, FavoritesView
  stores/       shop.js (Pinia)
  data/         products.js
  router/       index.js
```
