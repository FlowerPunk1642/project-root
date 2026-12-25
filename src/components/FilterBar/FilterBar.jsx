import { CATEGORIES } from '../../api/products.js';
import styles from './FilterBar.module.css';

export default function FilterBar({ search, onSearchChange, filters, onFiltersChange, errors }) {
  const set = (patch) => onFiltersChange({ ...filters, ...patch });

  return (
    <search className={styles.filterBar} aria-label="Поиск и фильтры">
      <div className={styles.field}>
        <label htmlFor="product-search">Поиск по названию</label>
        <input
          id="product-search"
          type="search"
          className={styles.input}
          value={search}
          placeholder="Например, ноутбук"
          onChange={(e) => onSearchChange(e.target.value)}
        />
      </div>

      <div className={styles.field}>
        <label htmlFor="filter-category">Категория</label>
        <select
          id="filter-category"
          className={styles.select}
          value={filters.category}
          onChange={(e) => set({ category: e.target.value })}
        >
          <option value="">Все категории</option>
          {CATEGORIES.map((c) => (
            <option key={c} value={c}>
              {c}
            </option>
          ))}
        </select>
      </div>

      <div className={styles.field}>
        <label htmlFor="filter-min">Цена от, ₽</label>
        <input
          id="filter-min"
          type="number"
          min="0"
          inputMode="numeric"
          className={styles.input}
          value={filters.min}
          aria-invalid={Boolean(errors.min)}
          aria-describedby={errors.min ? 'filter-min-error' : undefined}
          onChange={(e) => set({ min: e.target.value })}
        />
        {errors.min && (
          <span id="filter-min-error" className={styles.error} role="alert">
            {errors.min}
          </span>
        )}
      </div>

      <div className={styles.field}>
        <label htmlFor="filter-max">Цена до, ₽</label>
        <input
          id="filter-max"
          type="number"
          min="0"
          inputMode="numeric"
          className={styles.input}
          value={filters.max}
          aria-invalid={Boolean(errors.max)}
          aria-describedby={errors.max ? 'filter-max-error' : undefined}
          onChange={(e) => set({ max: e.target.value })}
        />
        {errors.max && (
          <span id="filter-max-error" className={styles.error} role="alert">
            {errors.max}
          </span>
        )}
      </div>

      <label className={styles.checkboxLabel}>
        <input
          type="checkbox"
          checked={filters.onlyInStock}
          onChange={(e) => set({ onlyInStock: e.target.checked })}
        />
        Только в наличии
      </label>
    </search>
  );
}
