import { useEffect, useState } from 'react';
import { useParams, useNavigate, useLocation } from 'react-router-dom';
import { fetchProductById } from '../api/products.js';
import { useCartContext } from '../context/CartContext.jsx';
import { formatPrice } from '../utils/formatters.js';
import { PLACEHOLDER_IMAGE } from '../utils/placeholder.js';

export default function DetailsPage() {
  const { id } = useParams();
  const navigate = useNavigate();
  const location = useLocation();
  const { addItem } = useCartContext();
  const [state, setState] = useState({ status: 'loading', product: null, error: '' });

  useEffect(() => {
    const controller = new AbortController();
    setState({ status: 'loading', product: null, error: '' });
    fetchProductById(id, { signal: controller.signal })
      .then((product) => setState({ status: 'success', product, error: '' }))
      .catch((err) => {
        if (err.name === 'AbortError') return;
        setState({ status: 'error', product: null, error: err.message });
      });
    return () => controller.abort();
  }, [id]);

  if (state.status === 'loading') return <p role="status">Загрузка товара…</p>;
  if (state.status === 'error') return <p role="alert">{state.error}</p>;

  const { product } = state;
  const backTo = location.state?.from ?? '/';

  return (
    <article>
      <button type="button" onClick={() => navigate(backTo)}>
        ← Назад
      </button>
      <h1>{product.title}</h1>
      <img
        src={product.image || PLACEHOLDER_IMAGE}
        alt={product.title}
        onError={(e) => {
          e.currentTarget.src = PLACEHOLDER_IMAGE;
        }}
      />
      <p>{product.description}</p>
      <p>Категория: {product.category}</p>
      <p>Рейтинг: {product.rating}</p>
      <p>
        <strong>{formatPrice(product.price)}</strong>
      </p>
      <p>{product.inStock ? 'В наличии' : 'Нет в наличии'}</p>
      <button type="button" disabled={!product.inStock} onClick={() => addItem(product)}>
        В корзину
      </button>
    </article>
  );
}
