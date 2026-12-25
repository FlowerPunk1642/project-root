import { Link } from 'react-router-dom';
import { useCartContext } from '../context/CartContext.jsx';
import { formatPrice } from '../utils/formatters.js';
import { PLACEHOLDER_IMAGE } from '../utils/placeholder.js';

export default function CartPage() {
  const { items, changeQuantity, removeItem, clearCart } = useCartContext();

  if (items.length === 0) {
    return (
      <section>
        <h1>Корзина</h1>
        <p>Корзина пуста.</p>
        <Link to="/">Перейти в каталог</Link>
      </section>
    );
  }

  const subtotal = items.reduce((sum, i) => sum + i.price * i.quantity, 0);

  return (
    <section>
      <h1>Корзина</h1>
      <ul style={{ listStyle: 'none', padding: 0, display: 'flex', flexDirection: 'column', gap: 12 }}>
        {items.map((item) => (
          <li key={item.productId} style={{ display: 'flex', flexWrap: 'wrap', gap: 12, alignItems: 'center' }}>
            <img
              src={item.image || PLACEHOLDER_IMAGE}
              alt=""
              width="64"
              height="48"
              onError={(e) => {
                e.currentTarget.src = PLACEHOLDER_IMAGE;
              }}
            />
            <Link to={`/product/${item.productId}`}>{item.title}</Link>
            <span>{formatPrice(item.price)}</span>
            <div role="group" aria-label={`Количество: ${item.title}`}>
              <button type="button" onClick={() => changeQuantity(item.productId, -1)} aria-label="Уменьшить количество">
                −
              </button>
              <span aria-live="polite"> {item.quantity} </span>
              <button type="button" onClick={() => changeQuantity(item.productId, 1)} aria-label="Увеличить количество">
                +
              </button>
            </div>
            <button type="button" onClick={() => removeItem(item.productId)}>
              Удалить
            </button>
          </li>
        ))}
      </ul>
      <p>
        <strong>Подытог: {formatPrice(subtotal)}</strong>
      </p>
      <div style={{ display: 'flex', gap: 12, flexWrap: 'wrap' }}>
        <button type="button" onClick={clearCart}>
          Очистить корзину
        </button>
        <Link to="/checkout">Оформить заказ</Link>
      </div>
    </section>
  );
}
