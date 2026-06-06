import { useTranslation } from "react-i18next";
import { formatMoney, getFinalPrice } from "../../utils/formatPrice";

interface Props {
  price?: number;
  discount?: number;
  size?: "sm" | "lg";
  className?: string;
}

export default function PriceDisplay({ price, discount, size = "sm", className = "" }: Props) {
  const { t, i18n } = useTranslation();
  const locale = i18n.language;
  const final = getFinalPrice(price, discount);
  const original = Number(price) || 0;
  const hasDiscount = (discount || 0) > 0 && original > final;

  if (final === 0) {
    return <span className={`price-free ${className}`}>{t("doctors.free")}</span>;
  }

  const priceClass = size === "lg" ? "price-lg" : "price-md";

  return (
    <div className={`price-block ${priceClass} ${className}`}>
      {hasDiscount && (
        <span className="price-original">{formatMoney(original, locale)}</span>
      )}
      <span className="price-current">{formatMoney(final, locale)}</span>
      {hasDiscount && original > 0 && (
        <span className="price-badge">
          -{(((discount || 0) / original) * 100).toFixed(2)}%
        </span>
      )}
    </div>
  );
}
