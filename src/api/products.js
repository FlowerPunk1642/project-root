// Async mock-API: имитирует сетевую задержку и поддерживает AbortSignal.
const PRODUCTS = [
  { id: 1, title: 'Смартфон Nova X', category: 'Смартфоны', price: 49990, inStock: true, rating: 4.7, image: '', description: '6.5" AMOLED, 128 ГБ, тройная камера.' },
  { id: 2, title: 'Ноутбук AeroBook 14', category: 'Ноутбуки', price: 89990, inStock: true, rating: 4.5, image: '', description: '14" IPS, 16 ГБ RAM, SSD 512 ГБ.' },
  { id: 3, title: 'Наушники SoundWave', category: 'Аудио', price: 7990, inStock: false, rating: 4.2, image: '', description: 'Беспроводные, шумоподавление, 30 часов работы.' },
  { id: 4, title: 'Умные часы FitPro', category: 'Гаджеты', price: 12990, inStock: true, rating: 4.4, image: '', description: 'GPS, пульсометр, водозащита 5 атм.' },
  { id: 5, title: 'Планшет TabMini 10', category: 'Планшеты', price: 24990, inStock: true, rating: 4.1, image: '', description: '10" дисплей, стилус в комплекте.' },
  { id: 6, title: 'Монитор ViewPro 27', category: 'Мониторы', price: 19990, inStock: true, rating: 4.6, image: '', description: '27" QHD, 144 Гц, IPS.' },
];

const DELAY_MS = 400;

function wait(ms, signal) {
  return new Promise((resolve, reject) => {
    if (signal?.aborted) {
      reject(new DOMException('Aborted', 'AbortError'));
      return;
    }
    const timer = setTimeout(resolve, ms);
    signal?.addEventListener('abort', () => {
      clearTimeout(timer);
      reject(new DOMException('Aborted', 'AbortError'));
    });
  });
}

export async function fetchProducts({ signal, query = '' } = {}) {
  await wait(DELAY_MS, signal);
  const q = query.trim().toLowerCase();
  return PRODUCTS.filter((p) => p.title.toLowerCase().includes(q)).map((p) => ({ ...p }));
}

export async function fetchProductById(id, { signal } = {}) {
  await wait(DELAY_MS, signal);
  const product = PRODUCTS.find((p) => p.id === Number(id));
  if (!product) {
    throw new Error(`Товар с id ${id} не найден`);
  }
  return { ...product };
}

export const CATEGORIES = [...new Set(PRODUCTS.map((p) => p.category))];
