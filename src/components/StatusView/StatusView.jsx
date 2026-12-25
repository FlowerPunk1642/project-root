import styles from './StatusView.module.css';

export function LoadingState({ text = 'Загрузка…' }) {
  return (
    <div className={styles.box} role="status">
      {text}
    </div>
  );
}

export function ErrorState({ message, onRetry }) {
  return (
    <div className={`${styles.box} ${styles.error}`} role="alert">
      <p>Не удалось загрузить данные: {message}</p>
      {onRetry && (
        <button type="button" className={styles.button} onClick={onRetry}>
          Повторить
        </button>
      )}
    </div>
  );
}

export function EmptyState({ text = 'Ничего не найдено' }) {
  return <div className={styles.box}>{text}</div>;
}
