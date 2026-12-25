import { Link } from 'react-router-dom';
import { useMemo } from 'react';
import { useCartContext } from '../context/CartContext.jsx';
import { formatPrice } from '../utils/formatters.js';
import { computeCartTotals, DISCOUNT_RATE, DISCOUNT_THRESHOLD, VAT_RATE } from '../utils/calculations.js';
import { PLACEHOLDER_IMAGE } from '../utils/placeholder.js';

export default function CartPage() {
  const { items, changeQuantity, removeItem, clearCart } = useCartContext();
  const totals = useMemo(() => computeCartTotals(items), [items]);

  if (items.length === 0) {
    return (
      <section>
        <h1>Корзина</h1>
        <p>Корзина пуста.</p>
        <Link to="/">Перейти в каталог</Link>
      </section>
    );
  }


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
      <dl>
        <dt>Подытог</dt>
        <dd>{formatPrice(totals.subtotal)}</dd>
        <dt>
          Скидка {DISCOUNT_RATE * 100}% (от {formatPrice(DISCOUNT_THRESHOLD)})
        </dt>
        <dd>−{formatPrice(totals.discount)}</dd>
        <dt>НДС {VAT_RATE * 100}% (включён)</dt>
        <dd>{formatPrice(totals.vat)}</dd>
        <dt>
          <strong>Итого</strong>
        </dt>
        <dd>
          <strong>{formatPrice(totals.total)}</strong>
        </dd>
      </dl>
      <div style={{ display: 'flex', gap: 12, flexWrap: 'wrap' }}>
        <button type="button" onClick={clearCart}>
          Очистить корзину
        </button>
        <Link to="/checkout">Оформить заказ</Link>
      </div>
    </section>
  );
}
