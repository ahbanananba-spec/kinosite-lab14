export function formatCurrency(amount) {
  return `${Number(amount || 0).toLocaleString("ru-RU")} ₸`;
}

export function formatDate(dateValue) {
  return new Date(dateValue).toLocaleString("ru-RU");
}