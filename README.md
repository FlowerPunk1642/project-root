# ТехноМаркет — интернет-магазин электроники (Вариант 1)

Одностраничное приложение (SPA) интернет-магазина электроники. Каталог товаров загружается из async mock-API с поддержкой отмены запросов (AbortController), живой поиск использует хук `useDebounce` (300 мс). Корзина хранится в `localStorage` через `CartContext` и считает подытог, скидку (5% от суммы 50 000 ₽), НДС (20%) и итог. Оформление заказа — управляемая форма с валидацией, счётчиком символов и атрибутами доступности.

## Технологический стек

| Категория | Пакет | Версия |
| --- | --- | --- |
| UI | react, react-dom | 19.3.x |
| Маршрутизация | react-router-dom | 7.x |
| Сборщик | vite | 6.x |
| Плагин React | @vitejs/plugin-react | 4.x |
| Линтер | oxlint | 1.x |
| Язык | JavaScript (ES2023+, JSX) | — |
| Стили | CSS Grid, Flexbox, CSS Modules, CSS-переменные | — |

## Реализованный функционал

- Каталог товаров с живым поиском по названию (useDebounce 300 мс + AbortController).
- Фильтры: категория, цена «от/до» с валидацией (min ≤ max, неотрицательность), «Только в наличии».
- Карточка товара с кнопкой «Назад» (useNavigate) и сохранением контекста пути (useLocation).
- Корзина: добавление, изменение количества (+/−), удаление, очистка; расчёт подытога, скидки, НДС и итога в `useMemo`.
- Оформление заказа: валидация по `touched`/`onBlur` и `onSubmit`, `noValidate`, `aria-invalid`, `aria-describedby`, `role="alert"`, счётчик символов комментария (мягкий лимит 200).
- Состояния UI: loading, error (с кнопкой «Повторить»), empty, success.
- SVG-заглушка (Data URI) при отсутствии изображения или ошибке загрузки (`onError`).
- Адаптивная вёрстка на CSS Grid (`grid-template-areas`) с перестройкой через `@media`.

## Карта маршрутов

| Путь | Страница | Описание |
| --- | --- | --- |
| `/` | HomePage | Каталог с поиском и фильтрами |
| `/product/:id` | DetailsPage | Карточка товара (загрузка по `id`) |
| `/cart` | CartPage | Корзина и итоги |
| `/checkout` | CheckoutPage | Оформление заказа |
| `*` | NotFoundPage | Страница 404 со ссылкой на главную |

## Структура проекта

```
project-root/
├── public/
├── src/
│   ├── api/          # async mock-API (products.js) с поддержкой AbortSignal
│   ├── components/   # Layout, FilterBar, ProductCard, StatusView (+ *.module.css)
│   ├── context/      # CartContext.jsx — createContext, провайдер, useCartContext, localStorage
│   ├── hooks/        # useDebounce.js — задержка значения (300 мс)
│   ├── pages/        # HomePage, DetailsPage, CartPage, CheckoutPage, NotFoundPage
│   ├── styles/       # variables.css — токены (:root) и базовый reset
│   ├── utils/        # validators.js, calculations.js, formatters.js, placeholder.js
│   ├── App.jsx       # конфигурация маршрутов
│   └── main.jsx      # точка входа (BrowserRouter + CartProvider)
├── .env.example
├── .gitignore
├── index.html
├── package.json
└── vite.config.js
```

- `src/pages` — страницы, привязанные к маршрутам.
- `src/components` — переиспользуемые UI-компоненты и их стили.
- `src/context` — глобальное состояние корзины без prop drilling.
- `src/hooks` — пользовательские хуки.
- `src/utils` — чистые функции: валидация, расчёты, форматирование.
- `src/api` — запросы к данным с отменой через AbortSignal.

## Инструкция по запуску

```bash
# 1. Клонирование репозитория
git clone https://github.com/FlowerPunk1642/project-root.git
cd project-root

# 2. Установка зависимостей
npm install

# 3. Настройка окружения (необязательно: приложение работает на mock-API без .env)
cp .env.example .env

# 4. Режим разработки
npm run dev

# 5. Проверка линтером (должно быть 0 ошибок)
npm run lint

# 6. Production-сборка (папка dist/)
npm run build
```

## Источник данных и ограничения

- Данные берутся из **async mock-API** (`src/api/products.js`): массив товаров в памяти, искусственная задержка 400 мс, поддержка `AbortSignal`. Внешний API не используется, поэтому `.env` необязателен.
- Корзина сохраняется в `localStorage` под ключом `technomarket.cart`. Повреждённый JSON обрабатывается через `try/catch` — корзина сбрасывается в пустую.
- **Способ сброса данных:** откройте DevTools → Application → Local Storage и удалите ключ `technomarket.cart`, либо выполните в консоли `localStorage.removeItem('technomarket.cart')` и перезагрузите страницу (F5).
- Оформление заказа не отправляет данные на сервер — заказ имитируется и очищает корзину.
