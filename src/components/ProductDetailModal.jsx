import { useContext, useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";
import { CartContext } from "./context/CartContext";
import { useLanguage } from "./context/LanguageContext";
import { formatCategory } from "../i18n/translations";

const SIZES = ["Small", "Medium", "Large", "Extra Large"];

export default function ProductDetailModal({ product, onClose }) {
  const { cart, setCart, addToCart, wishlist, toggleWishlist } =
    useContext(CartContext);
  const { lang, t } = useLanguage();
  const navigate = useNavigate();

  const [selectedSize, setSelectedSize] = useState("Small");
  const [activeImage, setActiveImage] = useState(product?.thumbnail || "");

  useEffect(() => {
    if (!product) return;

    const handleKeyDown = (e) => {
      if (e.key === "Escape") onClose();
    };

    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    window.addEventListener("keydown", handleKeyDown);

    return () => {
      document.body.style.overflow = previousOverflow;
      window.removeEventListener("keydown", handleKeyDown);
    };
  }, [product, onClose]);

  if (!product) return null;

  const isWishlisted = wishlist.includes(product.id);
  const galleryImages =
    product.images && product.images.length > 0
      ? product.images.slice(0, 4)
      : [product.thumbnail];

  const displayedImage = activeImage || product.thumbnail;
  const priceValue = Number(product.price || 0).toFixed(2);
  const categoryName = product.category
    ? formatCategory(product.category, lang)
    : t("product.categoryFallback");

  const keyFeatures = [
    {
      label: product.brand
        ? t("product.brandAndCategory")
        : t("product.categoryLabel"),
      value: product.brand ? `${product.brand} — ${categoryName}` : categoryName,
    },
    {
      label: t("product.customerRating"),
      value: product.rating
        ? `★ ${Number(product.rating).toFixed(1)} / 5 ${t("product.ratingSuffix")}`
        : t("product.ratingFallback"),
    },
    {
      label: t("product.availability"),
      value:
        product.stock > 0
          ? `${t("product.inStock")} (${product.stock} ${t("product.left")})`
          : t("product.readyToRestock"),
    },
    {
      label: t("product.warrantyAndShipping"),
      value:
        product.warrantyInformation ||
        product.shippingInformation ||
        t("product.defaultWarranty"),
    },
  ];

  const handleProceed = async () => {
    const existing = cart.find(
      (item) => String(item.id) === String(product.id)
    );

    if (existing) {
      setCart(
        cart.map((item) =>
          String(item.id) === String(product.id)
            ? { ...item, size: selectedSize }
            : item
        )
      );
    } else {
      await addToCart(
        {
          id: product.id,
          name: product.title,
          price: product.price,
          image: product.thumbnail,
        },
        1,
        selectedSize
      );
    }

    onClose();
    navigate("/cards");
  };

  return (
    <div
      className="fixed inset-0 z-50 bg-neutral-950/50 backdrop-blur-xs flex items-center justify-center p-3 sm:p-6 overflow-y-auto"
      onClick={onClose}
      role="dialog"
      aria-modal="true"
      aria-labelledby="product-modal-title"
    >
      <div
        className="relative bg-white w-full max-w-4xl rounded-[28px] p-4 sm:p-6 md:p-7 shadow-2xl border border-neutral-200/70 my-auto max-h-[92vh] overflow-y-auto"
        onClick={(e) => e.stopPropagation()}
      >
        {/* Close Button */}
        <button
          type="button"
          onClick={onClose}
          aria-label={t("product.closeDetails")}
          className="absolute top-3.5 right-3.5 z-20 w-9 h-9 rounded-full bg-neutral-100 hover:bg-neutral-200 text-neutral-700 flex items-center justify-center transition cursor-pointer"
        >
          <svg
            className="w-4 h-4"
            viewBox="0 0 24 24"
            fill="none"
            stroke="currentColor"
            strokeWidth="2.2"
            strokeLinecap="round"
          >
            <path d="M18 6L6 18M6 6l12 12" />
          </svg>
        </button>

        <div className="grid grid-cols-1 md:grid-cols-[1fr_1.15fr] gap-6 md:gap-8 items-stretch">
          {/* Left: Product Image Stage */}
          <div className="flex flex-col gap-3">
            <div className="relative flex-1 min-h-[260px] sm:min-h-[340px] rounded-[22px] bg-gradient-to-b from-neutral-200/70 via-neutral-100/85 to-neutral-50 flex items-center justify-center p-6 overflow-hidden">
              <button
                type="button"
                onClick={() => toggleWishlist(product.id)}
                aria-label={
                  isWishlisted
                    ? t("product.removeFromWishlist")
                    : t("product.addToWishlist")
                }
                className="absolute top-3.5 left-3.5 z-10 w-10 h-10 rounded-full bg-white/80 backdrop-blur-md border border-white shadow-xs flex items-center justify-center transition hover:scale-105 cursor-pointer"
              >
                <svg
                  className={`w-5 h-5 ${
                    isWishlisted
                      ? "fill-rose-500 stroke-rose-500"
                      : "fill-none stroke-neutral-600"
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
                src={displayedImage}
                alt={product.title}
                className="w-full max-h-[300px] sm:max-h-[340px] object-contain"
              />
            </div>

            {galleryImages.length > 1 && (
              <div className="flex items-center gap-2 overflow-x-auto no-scrollbar pb-1">
                {galleryImages.map((imgUrl, idx) => (
                  <button
                    key={`${imgUrl}-${idx}`}
                    type="button"
                    onClick={() => setActiveImage(imgUrl)}
                    className={`w-16 h-16 rounded-xl bg-neutral-100 p-1.5 shrink-0 border-2 transition cursor-pointer ${
                      displayedImage === imgUrl
                        ? "border-neutral-950"
                        : "border-transparent hover:border-neutral-300"
                    }`}
                  >
                    <img
                      src={imgUrl}
                      alt=""
                      className="w-full h-full object-contain"
                    />
                  </button>
                ))}
              </div>
            )}
          </div>

          {/* Right: Product Details */}
          <div className="flex flex-col justify-between pr-0 md:pr-4">
            <div>
              {/* Title & Price */}
              <div className="flex items-start justify-between gap-4">
                <h2
                  id="product-modal-title"
                  className="text-xl sm:text-2xl font-bold text-neutral-950 leading-tight"
                >
                  {product.title}
                </h2>
                <span className="text-xl sm:text-2xl font-bold text-neutral-950 shrink-0 tabular-nums">
                  ${priceValue}
                </span>
              </div>

              {/* Full Description */}
              <p className="text-sm text-neutral-600 leading-relaxed mt-3">
                {product.description}
              </p>

              {/* Key Features */}
              <div className="mt-5">
                <h3 className="text-xs font-semibold uppercase tracking-wider text-neutral-900 mb-3">
                  {t("product.keyFeatures")}
                </h3>
                <ul className="grid grid-cols-1 sm:grid-cols-2 gap-x-5 gap-y-2.5 text-xs sm:text-[13px] text-neutral-600 leading-relaxed">
                  {keyFeatures.map((feature) => (
                    <li key={feature.label} className="flex items-start gap-2">
                      <span className="mt-1.5 w-1.5 h-1.5 rounded-full bg-neutral-900 shrink-0" />
                      <span>
                        <strong className="font-semibold text-neutral-900">
                          {feature.label}:
                        </strong>{" "}
                        {feature.value}
                      </span>
                    </li>
                  ))}
                </ul>
              </div>

              {/* Size Selector */}
              <div className="mt-6">
                <p className="text-xs font-semibold text-neutral-900 mb-2.5">
                  {t("product.selectSize")}
                </p>
                <div className="flex flex-wrap gap-2">
                  {SIZES.map((size) => (
                    <button
                      key={size}
                      type="button"
                      onClick={() => setSelectedSize(size)}
                      className={`px-4 py-2 rounded-full text-xs sm:text-sm transition cursor-pointer ${
                        selectedSize === size
                          ? "border border-neutral-950 bg-neutral-50 text-neutral-950 font-semibold shadow-xs"
                          : "border border-neutral-200 bg-white text-neutral-600 hover:border-neutral-400 hover:text-neutral-900"
                      }`}
                    >
                      {t(`product.sizes.${size}`)}
                    </button>
                  ))}
                </div>
              </div>
            </div>

            {/* Proceed to Checkout CTA */}
            <button
              type="button"
              onClick={handleProceed}
              className="w-full mt-7 py-3.5 px-6 rounded-xl bg-gradient-to-b from-neutral-800 to-neutral-950 hover:from-neutral-700 hover:to-neutral-900 active:scale-[0.99] text-white text-sm sm:text-[15px] font-semibold shadow-[inset_0_1px_0_rgba(255,255,255,0.16),0_4px_12px_rgba(0,0,0,0.2)] transition-all duration-200 cursor-pointer tabular-nums"
            >
              {t("product.proceedToCheckoutBtn")} ${priceValue}
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}
