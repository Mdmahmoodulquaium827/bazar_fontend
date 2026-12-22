import { useContext } from "react";
import { CartContext } from "./context/CartContext";
import { useLanguage } from "./context/LanguageContext";
import ProductCardBtn from "./ProductCardBtn";

export default function ProductCard({ product, onSelect }) {
  const { wishlist, toggleWishlist } = useContext(CartContext);
  const { t } = useLanguage();

  const isWishlisted = wishlist.includes(product.id);
  const priceValue = Number(product.price || 0).toFixed(2);

  const handleHeartClick = (e) => {
    e.stopPropagation();
    toggleWishlist(product.id);
  };

  return (
    <article
      onClick={() => onSelect?.(product)}
      className="group bg-white border border-neutral-200/80 rounded-[24px] p-3.5 sm:p-4 shadow-[0_4px_24px_rgba(15,23,42,0.04)] hover:shadow-[0_14px_34px_rgba(15,23,42,0.09)] hover:-translate-y-0.5 transition-all duration-300 flex flex-col h-full cursor-pointer"
    >
      {/* Image Stage */}
      <div className="relative rounded-[18px] bg-gradient-to-b from-neutral-200/65 via-neutral-100/85 to-neutral-50 aspect-[4/3] overflow-hidden flex items-center justify-center p-4">
        <button
          type="button"
          onClick={handleHeartClick}
          aria-label={
            isWishlisted
              ? t("product.removeFromWishlist")
              : t("product.addToWishlist")
          }
          className="absolute top-3 left-3 z-10 w-9 h-9 rounded-full bg-white/75 backdrop-blur-md border border-white/80 shadow-xs flex items-center justify-center transition hover:scale-105 cursor-pointer"
        >
          <svg
            className={`w-[18px] h-[18px] transition-colors ${
              isWishlisted
                ? "fill-rose-500 stroke-rose-500"
                : "fill-none stroke-neutral-600 group-hover:stroke-neutral-800"
            }`}
            viewBox="0 0 24 24"
            strokeWidth="1.9"
            strokeLinecap="round"
            strokeLinejoin="round"
          >
            <path d="M20.84 4.61a5.5 5.5 0 0 0-7.78 0L12 5.67l-1.06-1.06a5.5 5.5 0 0 0-7.78 7.78l1.06 1.06L12 21.23l7.78-7.78 1.06-1.06a5.5 5.5 0 0 0 0-7.78z" />
          </svg>
        </button>

        <img
          src={product.thumbnail}
          alt={product.title}
          loading="lazy"
          className="w-full h-full object-contain transition-transform duration-300 group-hover:scale-105"
        />
      </div>

      {/* Title & Price */}
      <div className="flex items-start justify-between gap-3 mt-3.5 px-0.5">
        <h3 className="text-[15px] sm:text-base font-bold text-neutral-900 line-clamp-1 group-hover:text-neutral-950">
          {product.title}
        </h3>
        <span className="text-[15px] sm:text-base font-bold text-neutral-950 shrink-0 tabular-nums">
          ${priceValue}
        </span>
      </div>

      {/* Short Description */}
      <p className="text-xs sm:text-[13px] text-neutral-500 line-clamp-2 mt-1 px-0.5 leading-relaxed flex-1">
        {product.description || t("product.defaultDesc")}
      </p>

      {/* Add to Cart Button */}
      <div className="mt-4">
        <ProductCardBtn
          product={{
            id: product.id,
            name: product.title,
            price: product.price,
            image: product.thumbnail,
          }}
        />
      </div>
    </article>
  );
}
