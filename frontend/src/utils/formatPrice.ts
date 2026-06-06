export function getFinalPrice(price?: number, discount?: number): number {
  const base = Number(price) || 0;
  const off = Number(discount) || 0;
  return Math.max(0, Math.round((base - off) * 100) / 100);
}

export function formatMoney(amount: number, locale = "en"): string {
  return new Intl.NumberFormat(locale === "ar" ? "ar-EG" : "en-EG", {
    style: "currency",
    currency: "EGP", 
    minimumFractionDigits: 0, 
    maximumFractionDigits: 0,
  }).format(amount);
}

export function formatPriceValue(amount: number, locale = "en"): string {
  return new Intl.NumberFormat(locale === "ar" ? "ar-EG" : "en-EG", {
    minimumFractionDigits: 0,
    maximumFractionDigits: 0,
  }).format(amount);
}