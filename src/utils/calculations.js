export const DISCOUNT_THRESHOLD = 50000;
export const DISCOUNT_RATE = 0.05;
export const VAT_RATE = 0.2;

// Чистая функция расчёта итогов корзины: подытог, скидка, НДС и итог.
export function computeCartTotals(items) {
  const subtotal = items.reduce((sum, i) => sum + i.price * i.quantity, 0);
  const discount = subtotal >= DISCOUNT_THRESHOLD ? Math.round(subtotal * DISCOUNT_RATE) : 0;
  const afterDiscount = subtotal - discount;
  const vat = Math.round(afterDiscount * VAT_RATE);
  const total = afterDiscount;
  return { subtotal, discount, afterDiscount, vat, total };
}
