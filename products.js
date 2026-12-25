// ===== НАСТРОЙКИ МАГАЗИНА =====
const SHOP = {
  name: 'Lola',
  telegram: '',   // имя аккаунта без @, например: 'lola_shop'
  demo: true,     // true: сверху видна надпись «Это пример магазина»
};

// ===== КАТЕГОРИИ =====
const CATEGORIES = [
  { id: 'clothes',   ru: 'Одежда',    uz: 'Kiyim' },
  { id: 'cosmetics', ru: 'Косметика', uz: 'Kosmetika' },
  { id: 'flowers',   ru: 'Цветы',     uz: 'Gullar' },
];

// ===== ТОВАРЫ =====
// id: свой у каждого товара. price: только цифры, в сумах. photo: файл из папки img.
const PRODUCTS = [
  { id: 1, category: 'clothes',   ru: 'Льняное платье',           uz: 'Ayollar zigʻir koʻylagi',  price: 389000, photo: 'dress.png' },
  { id: 2, category: 'clothes',   ru: 'Мужская хлопковая рубашка', uz: 'Erkaklar paxta koʻylagi', price: 249000, photo: 'shirt.png' },
  { id: 3, category: 'clothes',   ru: 'Жакет из адраса',          uz: 'Adras jaket',              price: 520000, photo: 'jacket.png' },
  { id: 4, category: 'cosmetics', ru: 'Крем для рук',             uz: 'Qoʻl kremi',               price: 45000,  photo: 'cream.png' },
  { id: 5, category: 'cosmetics', ru: 'Матовая помада',           uz: 'Mat lab boʻyogʻi',         price: 79000,  photo: 'lipstick.png' },
  { id: 6, category: 'cosmetics', ru: 'Сыворотка для лица',       uz: 'Yuz uchun zardob',         price: 135000, photo: 'serum.png' },
  { id: 7, category: 'flowers',   ru: 'Букет тюльпанов',          uz: 'Lola guldastasi',          price: 150000, photo: 'tulips.png' },
  { id: 8, category: 'flowers',   ru: 'Розы, 25 штук',            uz: 'Atirgullar, 25 dona',      price: 375000, photo: 'roses.png' },
  { id: 9, category: 'flowers',   ru: 'Орхидея в горшке',         uz: 'Tuvakdagi orxideya',       price: 290000, photo: 'orchid.png' },
];
