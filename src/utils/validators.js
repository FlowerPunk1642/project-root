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
