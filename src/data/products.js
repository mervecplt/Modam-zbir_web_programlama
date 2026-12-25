export const categories = ['Elbise', 'Üst Giyim', 'Alt Giyim', 'Dış Giyim', 'Aksesuar']

export const categoryIcons = {
  Elbise: '👗',
  'Üst Giyim': '👚',
  'Alt Giyim': '👖',
  'Dış Giyim': '🧥',
  Aksesuar: '👜'
}

const clothingSizes = ['S', 'M', 'L', 'XL']
const oneSize = ['Standart']

export const products = [
  {
    id: 1, name: 'Saten Midi Elbise', category: 'Elbise', price: 1290, oldPrice: 1590, isNew: true,
    colors: [{ name: 'Gül Kurusu', hex: '#d9a5a0' }, { name: 'Zeytin', hex: '#7d8461' }],
    sizes: clothingSizes,
    description: 'Akışkan saten dokusu ve beli saran kesimiyle gündüzden geceye uzanan şık bir elbise.'
  },
  {
    id: 2, name: 'Keten Gömlek Elbise', category: 'Elbise', price: 990, oldPrice: null, isNew: false,
    colors: [{ name: 'Krem', hex: '#e8dcc4' }, { name: 'Gökyüzü', hex: '#9ab7d3' }],
    sizes: clothingSizes,
    description: 'Yazın serinliği için doğal keten karışımlı, düğmeli ve kemerli rahat kesim.'
  },
  {
    id: 3, name: 'Kloş Mini Elbise', category: 'Elbise', price: 849, oldPrice: 1099, isNew: false,
    colors: [{ name: 'Siyah', hex: '#2b2b2b' }, { name: 'Bordo', hex: '#7a2b3a' }],
    sizes: clothingSizes,
    description: 'Dizüstü boyu ve kloş etek yapısıyla hareketli, eğlenceli bir parça.'
  },
  {
    id: 4, name: 'Oversize Triko Kazak', category: 'Üst Giyim', price: 790, oldPrice: null, isNew: true,
    colors: [{ name: 'Bej', hex: '#cdb89a' }, { name: 'Antrasit', hex: '#4a4d52' }],
    sizes: clothingSizes,
    description: 'Yumuşak dokulu, bol kesim triko. Soğuk günlerin vazgeçilmez parçası.'
  },
  {
    id: 5, name: 'Poplin Basic Gömlek', category: 'Üst Giyim', price: 590, oldPrice: 690, isNew: false,
    colors: [{ name: 'Beyaz', hex: '#f1efe9' }, { name: 'Mavi', hex: '#a9c4e0' }],
    sizes: clothingSizes,
    description: 'Her dolapta yeri olan, ütü gerektirmeyen klasik poplin gömlek.'
  },
  {
    id: 6, name: 'Crop Sweatshirt', category: 'Üst Giyim', price: 520, oldPrice: null, isNew: true,
    colors: [{ name: 'Lila', hex: '#b7a4cf' }, { name: 'Gri', hex: '#b5b7ba' }],
    sizes: clothingSizes,
    description: 'İçi şardonlu pamuklu kumaşıyla günlük kombinlerin rahat tercihi.'
  },
  {
    id: 7, name: 'Yüksek Bel Wide Leg Pantolon', category: 'Alt Giyim', price: 890, oldPrice: 1090, isNew: false,
    colors: [{ name: 'Kum', hex: '#c9b79c' }, { name: 'Lacivert', hex: '#2c3e5a' }],
    sizes: clothingSizes,
    description: 'Bacağı uzun gösteren yüksek bel ve bol paça kesim.'
  },
  {
    id: 8, name: 'Plisé Midi Etek', category: 'Alt Giyim', price: 690, oldPrice: null, isNew: true,
    colors: [{ name: 'Nane', hex: '#a9cdb9' }, { name: 'Şampanya', hex: '#dcc6a0' }],
    sizes: clothingSizes,
    description: 'Hafif ve hareketli plise dokusuyla her adımda dalgalanan etek.'
  },
  {
    id: 9, name: 'Kaşe Palto', category: 'Dış Giyim', price: 2490, oldPrice: 2990, isNew: false,
    colors: [{ name: 'Deve Tüyü', hex: '#b58f62' }, { name: 'Siyah', hex: '#222222' }],
    sizes: clothingSizes,
    description: 'Çift düğmeli, uzun kesim sıcak tutan klasik kaşe palto.'
  },
  {
    id: 10, name: 'Deri Görünümlü Ceket', category: 'Dış Giyim', price: 1490, oldPrice: null, isNew: true,
    colors: [{ name: 'Kahve', hex: '#5b3a29' }, { name: 'Siyah', hex: '#1f1f1f' }],
    sizes: clothingSizes,
    description: 'Biker detaylı, astarlı ve kalıbı oturan şık ceket.'
  },
  {
    id: 11, name: 'Mini Omuz Çantası', category: 'Aksesuar', price: 650, oldPrice: 790, isNew: false,
    colors: [{ name: 'Krem', hex: '#ebe1cf' }, { name: 'Kırmızı', hex: '#b3342f' }],
    sizes: oneSize,
    description: 'Telefon ve cüzdan sığan, ayarlanabilir askılı küçük çanta.'
  },
  {
    id: 12, name: 'Yün Atkı', category: 'Aksesuar', price: 340, oldPrice: null, isNew: true,
    colors: [{ name: 'Hardal', hex: '#c9a13b' }, { name: 'Gri', hex: '#9a9da1' }],
    sizes: oneSize,
    description: 'Geniş ebatlı, yumuşak dokulu ve püsküllü kış atkısı.'
  }
]

export const getProduct = (id) => products.find((p) => p.id === Number(id))

export const formatPrice = (value) =>
  new Intl.NumberFormat('tr-TR', { style: 'currency', currency: 'TRY', maximumFractionDigits: 0 }).format(value)
