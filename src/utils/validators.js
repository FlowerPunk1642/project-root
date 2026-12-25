// Чистые функции валидации. Возвращают объект ошибок (пустой — значит ошибок нет).

export function validatePriceRange({ min, max }) {
  const errors = {};
  const minNum = min === '' || min == null ? null : Number(min);
  const maxNum = max === '' || max == null ? null : Number(max);

  if (minNum !== null && (Number.isNaN(minNum) || minNum < 0)) {
    errors.min = 'Минимальная цена должна быть неотрицательным числом';
  }
  if (maxNum !== null && (Number.isNaN(maxNum) || maxNum < 0)) {
    errors.max = 'Максимальная цена должна быть неотрицательным числом';
  }
  if (!errors.min && !errors.max && minNum !== null && maxNum !== null && minNum > maxNum) {
    errors.max = 'Максимум не может быть меньше минимума';
  }
  return errors;
}

export function validateSearchLength(value, limit = 100) {
  return value.length > limit ? `Не более ${limit} символов` : '';
}

export const COMMENT_LIMIT = 200;

export function validateOrder(draft) {
  const errors = {};
  if (!draft.fullName.trim()) {
    errors.fullName = 'Укажите имя и фамилию';
  } else if (draft.fullName.trim().length < 3) {
    errors.fullName = 'Имя должно содержать не менее 3 символов';
  }

  if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(draft.email.trim())) {
    errors.email = 'Введите корректный email';
  }

  if (!/^\+?\d{10,15}$/.test(draft.phone.replace(/[\s()-]/g, ''))) {
    errors.phone = 'Телефон: от 10 до 15 цифр';
  }

  if (!draft.address.trim()) {
    errors.address = 'Укажите адрес доставки';
  }

  if (!['courier', 'pickup'].includes(draft.deliveryType)) {
    errors.deliveryType = 'Выберите способ доставки';
  }

  return errors;
}
