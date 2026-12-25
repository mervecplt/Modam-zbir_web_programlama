<template>
  <footer class="footer">
    <div class="container footer-grid">
      <div>
        <div class="logo light">Butik<span>Nova</span></div>
        <p>Her güne uygun, kaliteli ve uygun fiyatlı kadın giyim. Bu site bir ders projesidir.</p>
      </div>
      <div>
        <h4>Alışveriş</h4>
        <RouterLink to="/urunler">Tüm Ürünler</RouterLink>
        <RouterLink :to="{ name: 'products', query: { kategori: 'Elbise' } }">Elbiseler</RouterLink>
        <RouterLink :to="{ name: 'products', query: { kategori: 'Dış Giyim' } }">Dış Giyim</RouterLink>
      </div>
      <div>
        <h4>Hesabım</h4>
        <RouterLink to="/sepet">Sepetim</RouterLink>
        <RouterLink to="/favoriler">Favorilerim</RouterLink>
      </div>
      <div>
        <h4>İletişim</h4>
        <p>destek@butiknova.example</p>
        <p>Hafta içi 09:00 - 18:00</p>
      </div>
    </div>
    <div class="copyright">© 2026 Butik Nova · Örnek ürün ve verilerle hazırlanmış demo projedir.</div>
  </footer>
</template>
