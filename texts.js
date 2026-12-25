// Надписи сайта на двух языках
const TEXTS = {
  ru: {
    title: 'Одежда, косметика и цветы', demo: 'Это пример магазина. Название, товары и цены условные.',
    h1: 'Одежда, косметика и цветы в одном заказе', lead: 'Соберите корзину. Заказ откроется в Telegram готовым сообщением.',
    all: 'Все', catalog: 'Каталог', add: 'В корзину', cart: 'Корзина', empty: 'В корзине пока пусто.', toCatalog: 'Перейти в каталог',
    total: 'Итого', name: 'Имя', phone: 'Телефон', order: 'Оформить заказ', remove: 'Удалить', close: 'Закрыть', more: 'Больше', less: 'Меньше',
    dark: 'Включить тёмную тему', light: 'Включить светлую тему', currency: 'сум', lang: 'Язык',
    errName: 'Введите имя.', errPhone: 'Проверьте телефон: нужно не меньше 9 цифр.',
    ready: 'Заказ готов', readyText: 'Нажмите «Отправить» в Telegram, чтобы мы получили заказ.', readyDemo: 'В рабочем магазине сейчас откроется Telegram с этим сообщением.',
    open: 'Открыть Telegram', copy: 'Скопировать текст', copied: 'Скопировано', back: 'Вернуться в корзину', clear: 'Очистить корзину',
    hello: 'Здравствуйте! Хочу заказать:',
  },
  uz: {
    title: 'Kiyim, kosmetika va gullar', demo: 'Bu namunaviy doʻkon. Nomi, mahsulotlar va narxlar shartli.',
    h1: 'Kiyim, kosmetika va gullar bitta buyurtmada', lead: 'Savatni toʻldiring. Buyurtma Telegramda tayyor xabar boʻlib ochiladi.',
    all: 'Hammasi', catalog: 'Katalog', add: 'Savatga', cart: 'Savat', empty: 'Savat hozircha boʻsh.', toCatalog: 'Katalogga oʻtish',
    total: 'Jami', name: 'Ism', phone: 'Telefon', order: 'Buyurtma berish', remove: 'Oʻchirish', close: 'Yopish', more: 'Koʻpaytirish', less: 'Kamaytirish',
    dark: 'Qorongʻi mavzuni yoqish', light: 'Yorugʻ mavzuni yoqish', currency: 'soʻm', lang: 'Til',
    errName: 'Ismingizni kiriting.', errPhone: 'Telefonni tekshiring: kamida 9 ta raqam kerak.',
    ready: 'Buyurtma tayyor', readyText: 'Buyurtmani olishimiz uchun Telegramda «Yuborish» tugmasini bosing.', readyDemo: 'Ishlaydigan doʻkonda hozir Telegram shu xabar bilan ochiladi.',
    open: 'Telegramni ochish', copy: 'Matnni nusxalash', copied: 'Nusxalandi', back: 'Savatga qaytish', clear: 'Savatni tozalash',
    hello: 'Assalomu alaykum! Buyurtma bermoqchiman:',
  },
};
