import { useEffect, useState } from 'react';

// Возвращает значение с задержкой. clearTimeout в cleanup обязателен:
// без него устаревший таймер успел бы обновить состояние после нового ввода.
export function useDebounce(value, delay = 300) {
  const [debounced, setDebounced] = useState(value);

  useEffect(() => {
    const timer = setTimeout(() => setDebounced(value), delay);
    return () => clearTimeout(timer);
  }, [value, delay]);

  return debounced;
}
