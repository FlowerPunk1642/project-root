import { Link, useLocation } from 'react-router-dom';
import { formatPrice } from '../../utils/formatters.js';
import { PLACEHOLDER_IMAGE } from '../../utils/placeholder.js';
import styles from './ProductCard.module.css';

export default function ProductCard({ product }) {
  const location = useLocation();

  return (
    <article className={styles.card}>
      <img
        className={styles.image}
        src={product.image || PLACEHOLDER_IMAGE}
        alt={product.title}
        loading="lazy"
        onError={(e) => {
          e.currentTarget.src = PLACEHOLDER_IMAGE;
        }}
      />
      <h2 className={styles.title}>
        <Link to={`/product/${product.id}`} state={{ from: location.pathname }}>
          {product.title}
        </Link>
      </h2>
      <div className={styles.meta}>
        <span>{product.category}</span>
        <span className={product.inStock ? styles.badge : `${styles.badge} ${styles.badgeOut}`}>
          {product.inStock ? 'В наличии' : 'Нет в наличии'}
        </span>
      </div>
      <p className={styles.price}>{formatPrice(product.price)}</p>
    </article>
  );
}
