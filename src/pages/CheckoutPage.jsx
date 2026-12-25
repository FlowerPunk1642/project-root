import { useMemo, useState } from 'react';
import { Link } from 'react-router-dom';
import { useCartContext } from '../context/CartContext.jsx';
import { computeCartTotals } from '../utils/calculations.js';
import { formatPrice } from '../utils/formatters.js';
import { COMMENT_LIMIT, validateOrder } from '../utils/validators.js';
import styles from './CheckoutPage.module.css';

const EMPTY_DRAFT = {
  fullName: '',
  email: '',
  phone: '',
  address: '',
  deliveryType: 'courier',
  comment: '',
};

export default function CheckoutPage() {
  const { items, clearCart } = useCartContext();
  const [draft, setDraft] = useState(EMPTY_DRAFT);
  const [touched, setTouched] = useState({});
  const [submitted, setSubmitted] = useState(false);
  const [placedOrder, setPlacedOrder] = useState(null);

  const errors = useMemo(() => validateOrder(draft), [draft]);
  const totals = useMemo(() => computeCartTotals(items), [items]);
  const showError = (field) => (touched[field] || submitted) && errors[field];

  const handleChange = (e) => {
    const { name, value } = e.target;
    setDraft((d) => ({ ...d, [name]: value }));
  };

  const handleBlur = (e) => {
    setTouched((t) => ({ ...t, [e.target.name]: true }));
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    setSubmitted(true);
    if (Object.keys(errors).length > 0 || items.length === 0) return;
    // Сохраняем итог до очистки корзины, иначе сумма будет 0.
    setPlacedOrder({ fullName: draft.fullName, total: totals.total });
    clearCart();
  };

  if (placedOrder) {
    return (
      <section>
        <h1>Оформление</h1>
        <p role="status" className={styles.success}>
          Спасибо, {placedOrder.fullName}! Заказ на сумму {formatPrice(placedOrder.total)} оформлен.
        </p>
        <Link to="/">Вернуться в каталог</Link>
      </section>
    );
  }

  if (items.length === 0) {
    return (
      <section>
        <h1>Оформление</h1>
        <p>Корзина пуста. Добавьте товары перед оформлением заказа.</p>
        <Link to="/">В каталог</Link>
      </section>
    );
  }

  const commentLength = draft.comment.length;
  const overLimit = commentLength > COMMENT_LIMIT;

  return (
    <section>
      <h1>Оформление заказа</h1>
      <form className={styles.form} noValidate onSubmit={handleSubmit}>
        <div className={styles.field}>
          <label htmlFor="fullName">Имя и фамилия</label>
          <input
            id="fullName"
            name="fullName"
            className={styles.input}
            value={draft.fullName}
            onChange={handleChange}
            onBlur={handleBlur}
            aria-invalid={Boolean(showError('fullName'))}
            aria-describedby={showError('fullName') ? 'fullName-error' : undefined}
            autoComplete="name"
          />
          {showError('fullName') && (
            <span id="fullName-error" className={styles.error} role="alert">
              {errors.fullName}
            </span>
          )}
        </div>

        <div className={styles.field}>
          <label htmlFor="email">Email</label>
          <input
            id="email"
            name="email"
            type="email"
            className={styles.input}
            value={draft.email}
            onChange={handleChange}
            onBlur={handleBlur}
            aria-invalid={Boolean(showError('email'))}
            aria-describedby={showError('email') ? 'email-error' : undefined}
            autoComplete="email"
          />
          {showError('email') && (
            <span id="email-error" className={styles.error} role="alert">
              {errors.email}
            </span>
          )}
        </div>

        <div className={styles.field}>
          <label htmlFor="phone">Телефон</label>
          <input
            id="phone"
            name="phone"
            type="tel"
            className={styles.input}
            value={draft.phone}
            onChange={handleChange}
            onBlur={handleBlur}
            aria-invalid={Boolean(showError('phone'))}
            aria-describedby={showError('phone') ? 'phone-error' : undefined}
            autoComplete="tel"
          />
          {showError('phone') && (
            <span id="phone-error" className={styles.error} role="alert">
              {errors.phone}
            </span>
          )}
        </div>

        <div className={styles.field}>
          <label htmlFor="address">Адрес доставки</label>
          <input
            id="address"
            name="address"
            className={styles.input}
            value={draft.address}
            onChange={handleChange}
            onBlur={handleBlur}
            aria-invalid={Boolean(showError('address'))}
            aria-describedby={showError('address') ? 'address-error' : undefined}
            autoComplete="street-address"
          />
          {showError('address') && (
            <span id="address-error" className={styles.error} role="alert">
              {errors.address}
            </span>
          )}
        </div>

        <fieldset className={styles.field}>
          <legend>Способ доставки</legend>
          <label>
            <input
              type="radio"
              name="deliveryType"
              value="courier"
              checked={draft.deliveryType === 'courier'}
              onChange={handleChange}
              onBlur={handleBlur}
            />{' '}
            Курьер
          </label>
          <label>
            <input
              type="radio"
              name="deliveryType"
              value="pickup"
              checked={draft.deliveryType === 'pickup'}
              onChange={handleChange}
              onBlur={handleBlur}
            />{' '}
            Самовывоз
          </label>
        </fieldset>

        <div className={styles.field}>
          <label htmlFor="comment">Комментарий к заказу</label>
          <textarea
            id="comment"
            name="comment"
            className={styles.textarea}
            value={draft.comment}
            onChange={handleChange}
            onBlur={handleBlur}
            aria-invalid={overLimit}
            aria-describedby="comment-counter"
          />
          <span
            id="comment-counter"
            className={overLimit ? `${styles.counter} ${styles.counterOver}` : styles.counter}
          >
            {commentLength} / {COMMENT_LIMIT}
            {overLimit && ' — превышен мягкий лимит'}
          </span>
        </div>

        <p>
          <strong>К оплате: {formatPrice(totals.total)}</strong>
        </p>

        <button type="submit" className={styles.submit}>
          Оформить заказ
        </button>
      </form>
    </section>
  );
}
