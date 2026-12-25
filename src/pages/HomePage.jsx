import { useEffect, useMemo, useState } from 'react';
import { fetchProducts } from '../api/products.js';
import FilterBar from '../components/FilterBar/FilterBar.jsx';
import ProductCard from '../components/ProductCard/ProductCard.jsx';
import { LoadingState, ErrorState, EmptyState } from '../components/StatusView/StatusView.jsx';
import { useDebounce } from '../hooks/useDebounce.js';
import { validatePriceRange } from '../utils/validators.js';
import styles from './HomePage.module.css';

const INITIAL_FILTERS = { category: '', min: '', max: '', onlyInStock: false };

export default function HomePage() {
  const [search, setSearch] = useState('');
  const debouncedSearch = useDebounce(search, 300);
  const [filters, setFilters] = useState(INITIAL_FILTERS);
  const [reloadKey, setReloadKey] = useState(0);
  const [state, setState] = useState({ status: 'loading', products: [], error: '' });

  // Запрос зависит от debounced-поиска; cleanup отменяет устаревший запрос (race condition).
  useEffect(() => {
    const controller = new AbortController();
    setState((s) => ({ ...s, status: 'loading', error: '' }));
    fetchProducts({ query: debouncedSearch, signal: controller.signal })
      .then((products) => setState({ status: 'success', products, error: '' }))
      .catch((err) => {
        if (err.name === 'AbortError') return;
        setState({ status: 'error', products: [], error: err.message });
      });
    return () => controller.abort();
  }, [debouncedSearch, reloadKey]);

  const priceErrors = useMemo(() => validatePriceRange(filters), [filters]);
  const hasPriceErrors = Object.keys(priceErrors).length > 0;

  const visible = useMemo(() => {
    if (hasPriceErrors) return [];
    const min = filters.min === '' ? null : Number(filters.min);
    const max = filters.max === '' ? null : Number(filters.max);
    return state.products.filter(
      (p) =>
        (!filters.category || p.category === filters.category) &&
        (min === null || p.price >= min) &&
        (max === null || p.price <= max) &&
        (!filters.onlyInStock || p.inStock),
    );
  }, [state.products, filters, hasPriceErrors]);

  return (
    <section>
      <h1>Каталог товаров</h1>
      <FilterBar
        search={search}
        onSearchChange={setSearch}
        filters={filters}
        onFiltersChange={setFilters}
        errors={priceErrors}
      />

      {state.status === 'loading' && <LoadingState text="Загрузка каталога…" />}
      {state.status === 'error' && (
        <ErrorState message={state.error} onRetry={() => setReloadKey((k) => k + 1)} />
      )}
      {state.status === 'success' && visible.length === 0 && <EmptyState />}
      {state.status === 'success' && visible.length > 0 && (
        <ul className={styles.grid}>
          {visible.map((product) => (
            <li key={product.id}>
              <ProductCard product={product} />
            </li>
          ))}
        </ul>
      )}
    </section>
  );
}
