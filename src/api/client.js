const products = [
  { id:'1', title:'Ноутбук Air 13', category:'Ноутбуки', price:69990, inStock:true, rating:4.8, image:'/laptop.svg', description:'Компактный ноутбук с 16 ГБ оперативной памяти и SSD 512 ГБ для учёбы, работы и творчества.' },
  { id:'2', title:'Ноутбук Studio 15', category:'Ноутбуки', price:89990, inStock:true, rating:4.9, image:'/laptop.svg', description:'Производительный ноутбук с 15-дюймовым дисплеем и SSD 1 ТБ.' },
  { id:'3', title:'Смартфон Nova 128 ГБ', category:'Смартфоны', price:29990, inStock:true, rating:4.6, image:'/phone.svg', description:'Смартфон с OLED-дисплеем, основной камерой 50 Мп и аккумулятором 5000 мА·ч.' },
  { id:'4', title:'Смартфон Nova Pro', category:'Смартфоны', price:44990, inStock:false, rating:4.8, image:'/phone.svg', description:'256 ГБ памяти, экран 120 Гц и быстрая зарядка.' },
  { id:'5', title:'Наушники Wave ANC', category:'Аудио', price:7990, inStock:true, rating:4.7, image:'/headphones.svg', description:'Беспроводные полноразмерные наушники с активным шумоподавлением.' },
  { id:'6', title:'Наушники Wave Lite', category:'Аудио', price:3990, inStock:true, rating:4.4, image:'/headphones.svg', description:'Лёгкие Bluetooth-наушники на каждый день.' },
  { id:'7', title:'Монитор View 27', category:'Мониторы', price:21990, inStock:true, rating:4.8, image:'/monitor.svg', description:'27-дюймовый IPS-монитор с разрешением 2560×1440 и частотой 165 Гц.' },
  { id:'8', title:'USB-C хаб 6-в-1', category:'Аксессуары', price:3490, inStock:true, rating:4.5, image:'', description:'Компактный переходник с HDMI, USB и кардридером. Поддержка Power Delivery.' },
  { id:'9', title:'Механическая клавиатура Key 75', category:'Аксессуары', price:5990, inStock:false, rating:4.6, image:'/keyboard.svg', description:'Компактная механическая клавиатура с подсветкой и сменными переключателями.' },
];

export const categories = [...new Set(products.map(product => product.category))];

function waitForData(getData, signal) {
  return new Promise((resolve, reject) => {
    const abortError = () => new DOMException('Запрос отменён', 'AbortError');
    if (signal?.aborted) return reject(abortError());
    const onAbort = () => { clearTimeout(timer); reject(abortError()); };
    const timer = setTimeout(() => {
      signal?.removeEventListener('abort', onAbort);
      try { resolve(getData()); } catch (error) { reject(error); }
    }, 350);
    signal?.addEventListener('abort', onAbort, { once:true });
  });
}

export function searchProducts(query = '', {signal} = {}) {
  const normalized = query.trim().toLowerCase();
  return waitForData(() => products.filter(product => product.title.toLowerCase().includes(normalized)), signal);
}
export function getProduct(id, {signal} = {}) {
  return waitForData(() => products.find(product => product.id === id) || null, signal);
}
