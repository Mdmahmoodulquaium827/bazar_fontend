import { useContext } from "react";
import { Link, useNavigate } from "react-router-dom";
import { CartContext } from "../context/CartContext";
import { useLanguage } from "../context/LanguageContext";
import { auth } from "../firebase";

import emptyBox from "../../assets/image/empty_green_box.png";

export default function Cards() {
  const { cart, setCart } = useContext(CartContext);
  const { t } = useLanguage();
  const navigate = useNavigate();

  const getQuantity = (item) => item.quantity || 1;

  const subtotal = cart.reduce(
    (total, item) => total + Number(item.price) * getQuantity(item),
    0
  );

  const totalItems = cart.reduce(
    (total, item) => total + getQuantity(item),
    0
  );

  const increase = (id) => {
    setCart((prevCart) =>
      prevCart.map((item) =>
        item.id === id
          ? { ...item, quantity: getQuantity(item) + 1 }
          : item
      )
    );
  };

  const decrease = (id) => {
    setCart((prevCart) =>
      prevCart.map((item) =>
        item.id === id && getQuantity(item) > 1
          ? { ...item, quantity: getQuantity(item) - 1 }
          : item
      )
    );
  };

  const removeItem = (id) => {
    setCart((prevCart) => prevCart.filter((item) => item.id !== id));
  };

  const handleCheckout = () => {
    if (auth.currentUser) {
      navigate("/checkout");
    } else {
      navigate("/login?redirect=/checkout");
    }
  };

  if (cart.length === 0) {
    return (
      <section className="max-w-[1360px] mx-auto px-4 sm:px-6 py-12 sm:py-16">
        <div className="bg-white border border-neutral-200/80 shadow-[0_4px_24px_rgba(15,23,42,0.04)] rounded-[28px] py-14 sm:py-20 px-6 flex flex-col items-center justify-center text-center">
          <div className="w-40 h-40 sm:w-48 sm:h-48 bg-neutral-100 rounded-full flex items-center justify-center mb-6">
            <img
              src={emptyBox}
              alt="Empty shopping cart"
              className="w-32 h-32 sm:w-40 sm:h-40 object-contain"
            />
          </div>

          <h1 className="text-2xl sm:text-3xl font-bold tracking-tight text-neutral-950">
            {t("cart.emptyTitle")}
          </h1>

          <p className="text-sm sm:text-base text-neutral-500 mt-2.5 max-w-md leading-relaxed">
            {t("cart.emptyDesc")}
          </p>

          <Link
            to="/products"
            className="mt-7 inline-flex items-center justify-center gap-2 bg-gradient-to-b from-neutral-800 to-neutral-950 hover:from-neutral-700 hover:to-neutral-900 text-white text-sm font-semibold px-7 py-3 rounded-xl shadow-[inset_0_1px_0_rgba(255,255,255,0.16),0_2px_8px_rgba(0,0,0,0.18)] transition"
          >
            ← {t("common.continueShopping")}
          </Link>
        </div>
      </section>
    );
  }

  const itemBadgeLabel =
    totalItems === 1 ? t("common.itemSingular") : t("common.itemPlural");
  const itemLowerLabel =
    totalItems === 1
      ? t("common.itemLowerSingular")
      : t("common.itemLowerPlural");

  return (
    <section className="max-w-[1360px] mx-auto px-3 sm:px-6 pt-7 sm:pt-10 pb-8">
      {/* Page Header */}
      <div className="mb-7 px-1">
        <p className="text-xs font-semibold uppercase tracking-wider text-emerald-800 mb-1.5">
          {t("cart.eyebrow")}
        </p>
        <div className="flex flex-wrap items-end justify-between gap-3">
          <div>
            <h1 className="text-2xl sm:text-3xl lg:text-4xl font-bold tracking-tight text-neutral-950">
              {t("cart.title")}
            </h1>
            <p className="text-sm text-neutral-500 mt-1">
              {t("cart.subtitle")}
            </p>
          </div>
          <span className="text-xs sm:text-sm font-semibold text-neutral-800 bg-white border border-neutral-200 px-4 py-2 rounded-full tabular-nums">
            {totalItems} {itemBadgeLabel}
          </span>
        </div>
      </div>

      {/* Layout Grid */}
      <div className="grid grid-cols-1 lg:grid-cols-[minmax(0,1fr)_360px] xl:grid-cols-[minmax(0,1fr)_390px] gap-6 items-start">
        {/* Left: Cart Items */}
        <div className="min-w-0">
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
            {cart.map((item) => (
              <article
                key={item.id}
                className="group bg-white border border-neutral-200/80 rounded-[24px] p-4 shadow-[0_4px_24px_rgba(15,23,42,0.04)] hover:shadow-[0_12px_30px_rgba(15,23,42,0.08)] transition-all duration-300 flex flex-col"
              >
                {/* Image Stage */}
                <div className="relative rounded-[18px] bg-gradient-to-b from-neutral-200/60 via-neutral-100/80 to-neutral-50 aspect-[4/3] flex items-center justify-center p-4 overflow-hidden">
                  <span className="absolute top-3 left-3 bg-white/85 backdrop-blur-xs text-emerald-800 text-[11px] font-semibold px-2.5 py-1 rounded-full border border-neutral-200/60">
                    {t("cart.inCartBadge")}
                  </span>
                  <button
                    type="button"
                    onClick={() => removeItem(item.id)}
                    aria-label={`Remove ${item.name || item.title || "product"}`}
                    className="absolute top-3 right-3 w-8 h-8 flex items-center justify-center rounded-full bg-white/85 backdrop-blur-xs text-neutral-500 hover:bg-rose-500 hover:text-white border border-neutral-200/60 transition cursor-pointer"
                  >
                    ✕
                  </button>
                  <img
                    src={item.image || item.thumbnail}
                    alt={item.name || item.title || "Product"}
                    className="w-full h-full object-contain transition-transform duration-300 group-hover:scale-105"
                  />
                </div>

                {/* Details */}
                <div className="pt-3.5 flex-1 flex flex-col">
                  <div className="flex items-start justify-between gap-2">
                    <h2 className="text-base font-bold text-neutral-900 line-clamp-2">
                      {item.name || item.title || "Product"}
                    </h2>
                    <span className="text-base font-bold text-neutral-950 shrink-0 tabular-nums">
                      ${Number(item.price).toFixed(2)}
                    </span>
                  </div>

                  {(item.size || item.color) && (
                    <p className="text-xs text-neutral-500 mt-1">
                      {[
                        item.size &&
                          `${t("cart.sizeLabel")}: ${
                            t(`product.sizes.${item.size}`) || item.size
                          }`,
                        item.color &&
                          `${t("cart.colorLabel")}: ${
                            t(`product.colors.${item.color}`) || item.color
                          }`,
                      ]
                        .filter(Boolean)
                        .join(" · ")}
                    </p>
                  )}

                  <div className="mt-4 pt-3 border-t border-neutral-100 flex items-center justify-between gap-3">
                    <div className="flex items-center border border-neutral-200 rounded-xl overflow-hidden bg-neutral-50">
                      <button
                        type="button"
                        onClick={() => decrease(item.id)}
                        disabled={getQuantity(item) <= 1}
                        className="w-9 h-9 text-neutral-700 hover:bg-neutral-200/70 disabled:opacity-35 disabled:cursor-not-allowed font-bold transition cursor-pointer"
                        aria-label="Decrease quantity"
                      >
                        −
                      </button>
                      <span className="w-9 text-center font-semibold text-neutral-900 text-sm tabular-nums">
                        {getQuantity(item)}
                      </span>
                      <button
                        type="button"
                        onClick={() => increase(item.id)}
                        className="w-9 h-9 text-neutral-700 hover:bg-neutral-200/70 font-bold transition cursor-pointer"
                        aria-label="Increase quantity"
                      >
                        +
                      </button>
                    </div>

                    <div className="text-right">
                      <p className="text-[11px] text-neutral-400">
                        {t("cart.itemTotal")}
                      </p>
                      <p className="text-sm font-bold text-neutral-950 tabular-nums">
                        ${(Number(item.price) * getQuantity(item)).toFixed(2)}
                      </p>
                    </div>
                  </div>
                </div>
              </article>
            ))}
          </div>

          <Link
            to="/products"
            className="inline-flex items-center gap-2 text-sm font-semibold text-neutral-700 hover:text-neutral-950 mt-6 px-1 transition"
          >
            ← {t("common.continueShopping")}
          </Link>
        </div>

        {/* Right: Order Summary Card */}
        <aside className="bg-white border border-neutral-200/80 shadow-[0_4px_24px_rgba(15,23,42,0.04)] rounded-[24px] p-5 sm:p-7 lg:sticky lg:top-28">
          <h2 className="text-xl font-bold text-neutral-950">
            {t("cart.orderSummary")}
          </h2>
          <p className="text-xs sm:text-sm text-neutral-500 mt-1 mb-6">
            {t("cart.summarySubtitle")}
          </p>

          <div className="space-y-3.5 text-sm">
            <div className="flex justify-between items-center gap-3">
              <span className="text-neutral-500">
                {t("cart.subtotal")} ({totalItems} {itemLowerLabel})
              </span>
              <span className="font-semibold text-neutral-900 tabular-nums">
                ${subtotal.toFixed(2)}
              </span>
            </div>
            <div className="flex justify-between items-center gap-3">
              <span className="text-neutral-500">{t("cart.shippingFee")}</span>
              <span className="font-semibold text-emerald-700">
                {t("common.free")}
              </span>
            </div>
            <div className="flex justify-between items-center gap-3">
              <span className="text-neutral-500">{t("cart.estimatedTax")}</span>
              <span className="font-semibold text-neutral-900 tabular-nums">
                $0.00
              </span>
            </div>
          </div>

          <hr className="border-neutral-200/80 my-5" />

          <div className="flex justify-between items-center gap-3">
            <span className="text-base font-bold text-neutral-950">
              {t("cart.totalAmount")}
            </span>
            <span className="text-2xl font-bold text-neutral-950 tabular-nums">
              ${subtotal.toFixed(2)}
            </span>
          </div>

          <button
            type="button"
            onClick={handleCheckout}
            className="w-full mt-6 py-3.5 px-5 rounded-xl bg-gradient-to-b from-neutral-800 to-neutral-950 hover:from-neutral-700 hover:to-neutral-900 text-white text-sm font-semibold shadow-[inset_0_1px_0_rgba(255,255,255,0.16),0_2px_8px_rgba(0,0,0,0.18)] transition cursor-pointer"
          >
            {t("common.proceedToCheckout")} →
          </button>

          <Link
            to="/products"
            className="w-full flex items-center justify-center mt-2.5 py-3 px-5 rounded-xl border border-neutral-200 bg-white hover:bg-neutral-50 text-neutral-900 text-sm font-semibold transition"
          >
            {t("common.continueShopping")}
          </Link>

          <div className="mt-6 pt-5 border-t border-neutral-100 space-y-2.5 text-xs text-neutral-500">
            <div className="flex items-center gap-2.5">
              <span className="w-5 h-5 rounded-full bg-emerald-50 text-emerald-700 flex items-center justify-center font-bold text-[11px]">
                ✓
              </span>
              <span>{t("cart.secureCheckout")}</span>
            </div>
            <div className="flex items-center gap-2.5">
              <span className="w-5 h-5 rounded-full bg-emerald-50 text-emerald-700 flex items-center justify-center font-bold text-[11px]">
                ✓
              </span>
              <span>{t("cart.satisfactionGuaranteed")}</span>
            </div>
          </div>
        </aside>
      </div>
    </section>
  );
}
