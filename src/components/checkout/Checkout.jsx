import { useContext, useState } from "react";
import { Link } from "react-router-dom";
import { CartContext } from "../context/CartContext";
import { useLanguage } from "../context/LanguageContext";
import { auth } from "../firebase";
import { createOrderApi } from "../../api/client";

export default function Checkout() {
  const { cart, setCart, refreshCart } = useContext(CartContext);
  const { t } = useLanguage();
  const [placed, setPlaced] = useState(false);
  const [orderCode, setOrderCode] = useState("");
  const [submitting, setSubmitting] = useState(false);
  const [error, setError] = useState("");
  const [form, setForm] = useState({
    fullName: "",
    phone: "",
    address: "",
    city: "Dhaka",
    paymentMethod: "cod",
  });

  const total = cart.reduce(
    (sum, item) => sum + Number(item.price) * (item.quantity || 1),
    0
  );

  const handlePlaceOrder = async (e) => {
    e.preventDefault();
    setError("");

    if (!auth.currentUser) {
      setError("Please sign in before placing your order.");
      return;
    }

    setSubmitting(true);
    try {
      // Ensure backend cart has latest items before placing order
      await refreshCart();

      const order = await createOrderApi({
        shipping: {
          fullName: form.fullName.trim(),
          phone: form.phone.trim(),
          address: form.address.trim(),
          city: form.city.trim(),
        },
        paymentMethod: form.paymentMethod,
      });

      setOrderCode(order?.orderCode || "");
      setPlaced(true);
      setCart([]);
    } catch (err) {
      setError(
        err.message ||
          "Could not place order. Please check your phone number (01XXXXXXXXX) and address."
      );
    } finally {
      setSubmitting(false);
    }
  };

  if (placed) {
    return (
      <section className="max-w-xl mx-auto px-4 sm:px-6 py-14 sm:py-20">
        <div className="bg-white border border-neutral-200/80 shadow-[0_4px_24px_rgba(15,23,42,0.04)] rounded-[28px] p-8 sm:p-10 text-center">
          <div className="w-16 h-16 rounded-full bg-emerald-50 text-emerald-700 border border-emerald-200/60 flex items-center justify-center mx-auto mb-5 text-2xl font-bold">
            ✓
          </div>
          <h1 className="text-2xl sm:text-3xl font-bold text-neutral-950">
            {t("checkout.confirmedTitle")}
          </h1>
          <p className="text-sm text-neutral-500 mt-2.5 leading-relaxed">
            {t("checkout.confirmedDesc")}
          </p>
          {orderCode && (
            <p className="mt-4 inline-flex items-center px-3.5 py-1.5 rounded-full bg-neutral-100 text-xs font-semibold text-neutral-800 tabular-nums">
              Order ID: {orderCode}
            </p>
          )}
          <div className="mt-7 flex flex-col sm:flex-row gap-3 justify-center">
            <Link
              to="/dashboard/orders"
              className="px-6 py-3 rounded-xl bg-gradient-to-b from-neutral-800 to-neutral-950 hover:from-neutral-700 hover:to-neutral-900 text-white text-sm font-semibold transition"
            >
              {t("checkout.viewOrders")}
            </Link>
            <Link
              to="/products"
              className="px-6 py-3 rounded-xl border border-neutral-200 bg-white hover:bg-neutral-50 text-neutral-900 text-sm font-semibold transition"
            >
              {t("checkout.keepShopping")}
            </Link>
          </div>
        </div>
      </section>
    );
  }

  if (cart.length === 0) {
    return (
      <section className="max-w-xl mx-auto px-4 sm:px-6 py-14 sm:py-20">
        <div className="bg-white border border-neutral-200/80 shadow-[0_4px_24px_rgba(15,23,42,0.04)] rounded-[28px] p-8 sm:p-10 text-center">
          <h1 className="text-2xl font-bold text-neutral-950">
            {t("checkout.emptyTitle")}
          </h1>
          <p className="text-sm text-neutral-500 mt-2">
            {t("checkout.emptyDesc")}
          </p>
          <Link
            to="/products"
            className="inline-flex mt-6 px-6 py-3 rounded-xl bg-gradient-to-b from-neutral-800 to-neutral-950 text-white text-sm font-semibold transition"
          >
            {t("checkout.browseProducts")}
          </Link>
        </div>
      </section>
    );
  }

  return (
    <section className="max-w-5xl mx-auto px-3 sm:px-6 pt-7 sm:pt-10 pb-8">
      <div className="mb-7 px-1">
        <p className="text-xs font-semibold uppercase tracking-wider text-emerald-800 mb-1.5">
          {t("checkout.eyebrow")}
        </p>
        <h1 className="text-2xl sm:text-3xl font-bold tracking-tight text-neutral-950">
          {t("checkout.title")}
        </h1>
      </div>

      {!auth.currentUser && (
        <div className="mb-5 p-4 rounded-2xl bg-amber-50 border border-amber-200/80 flex flex-wrap items-center justify-between gap-3">
          <p className="text-sm text-amber-800 font-medium">
            Please sign in to complete your order and track it from your dashboard.
          </p>
          <Link
            to="/login?redirect=/checkout"
            className="px-4 py-2 rounded-xl bg-[#F04E23] hover:bg-[#d94118] text-white text-xs font-semibold transition"
          >
            Sign In
          </Link>
        </div>
      )}

      {error && (
        <div className="mb-5 p-3.5 rounded-xl bg-rose-50 border border-rose-200 text-rose-700 text-sm font-medium">
          {error}
        </div>
      )}

      <form
        onSubmit={handlePlaceOrder}
        className="grid grid-cols-1 lg:grid-cols-[1.25fr_1fr] gap-6 items-start"
      >
        {/* Left: Shipping Details */}
        <div className="bg-white border border-neutral-200/80 shadow-[0_4px_24px_rgba(15,23,42,0.04)] rounded-[24px] p-5 sm:p-7 space-y-5">
          <h2 className="text-lg font-bold text-neutral-950">
            {t("checkout.shippingDetails")}
          </h2>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            <div>
              <label className="block text-xs font-semibold text-neutral-700 mb-1.5">
                {t("checkout.fullName")}
              </label>
              <input
                type="text"
                required
                minLength={2}
                value={form.fullName}
                onChange={(e) => setForm({ ...form, fullName: e.target.value })}
                placeholder={t("checkout.fullNamePlaceholder")}
                className="w-full rounded-xl border border-neutral-200 bg-[#F6F6F7] px-3.5 py-2.5 text-sm outline-none focus:bg-white focus:border-neutral-900 transition"
              />
            </div>

            <div>
              <label className="block text-xs font-semibold text-neutral-700 mb-1.5">
                {t("checkout.phone")}
              </label>
              <input
                type="tel"
                required
                pattern="^01[3-9]\d{8}$"
                title="Enter a valid 11-digit BD mobile number starting with 01"
                value={form.phone}
                onChange={(e) => setForm({ ...form, phone: e.target.value })}
                placeholder="017XXXXXXXX"
                className="w-full rounded-xl border border-neutral-200 bg-[#F6F6F7] px-3.5 py-2.5 text-sm outline-none focus:bg-white focus:border-neutral-900 transition"
              />
            </div>
          </div>

          <div>
            <label className="block text-xs font-semibold text-neutral-700 mb-1.5">
              {t("checkout.streetAddress")}
            </label>
            <textarea
              required
              minLength={5}
              rows="3"
              value={form.address}
              onChange={(e) => setForm({ ...form, address: e.target.value })}
              placeholder={t("checkout.addressPlaceholder")}
              className="w-full rounded-xl border border-neutral-200 bg-[#F6F6F7] px-3.5 py-2.5 text-sm outline-none focus:bg-white focus:border-neutral-900 transition resize-none"
            />
          </div>

          <div>
            <label className="block text-xs font-semibold text-neutral-700 mb-1.5">
              {t("checkout.city")}
            </label>
            <input
              type="text"
              required
              minLength={2}
              value={form.city}
              onChange={(e) => setForm({ ...form, city: e.target.value })}
              className="w-full rounded-xl border border-neutral-200 bg-[#F6F6F7] px-3.5 py-2.5 text-sm outline-none focus:bg-white focus:border-neutral-900 transition"
            />
          </div>

          <div className="pt-2">
            <p className="text-xs font-semibold text-neutral-700 mb-2.5">
              {t("checkout.paymentMethod")}
            </p>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
              {[
                { id: "cod", label: t("checkout.cod") },
                { id: "card", label: t("checkout.card") },
              ].map((method) => (
                <button
                  key={method.id}
                  type="button"
                  onClick={() =>
                    setForm({ ...form, paymentMethod: method.id })
                  }
                  className={`px-4 py-3 rounded-xl text-sm font-medium border text-left transition cursor-pointer ${
                    form.paymentMethod === method.id
                      ? "border-neutral-950 bg-neutral-50 text-neutral-950 font-semibold"
                      : "border-neutral-200 bg-white text-neutral-600 hover:border-neutral-400"
                  }`}
                >
                  {method.label}
                </button>
              ))}
            </div>
          </div>
        </div>

        {/* Right: Order Summary */}
        <aside className="bg-white border border-neutral-200/80 shadow-[0_4px_24px_rgba(15,23,42,0.04)] rounded-[24px] p-5 sm:p-7">
          <h2 className="text-lg font-bold text-neutral-950 mb-4">
            {t("cart.orderSummary")}
          </h2>

          <div className="divide-y divide-neutral-100 max-h-72 overflow-y-auto pr-1">
            {cart.map((item) => (
              <div
                key={item.id}
                className="flex items-center justify-between gap-3 py-3"
              >
                <div className="flex items-center gap-3 min-w-0">
                  <div className="w-12 h-12 rounded-xl bg-neutral-100 p-1.5 shrink-0 flex items-center justify-center">
                    <img
                      src={item.image || item.thumbnail}
                      alt=""
                      className="w-full h-full object-contain"
                    />
                  </div>
                  <div className="min-w-0">
                    <p className="text-sm font-semibold text-neutral-900 truncate">
                      {item.name || item.title}
                    </p>
                    <p className="text-xs text-neutral-500">
                      {t("checkout.qtyLabel")} {item.quantity || 1}
                    </p>
                  </div>
                </div>
                <p className="text-sm font-semibold text-neutral-950 shrink-0 tabular-nums">
                  ${(Number(item.price) * (item.quantity || 1)).toFixed(2)}
                </p>
              </div>
            ))}
          </div>

          <hr className="border-neutral-200/80 my-5" />

          <div className="space-y-2.5 text-sm">
            <div className="flex justify-between">
              <span className="text-neutral-500">
                {t("checkout.shippingLabel")}
              </span>
              <span className="font-semibold text-emerald-700">
                {t("common.free")}
              </span>
            </div>
            <div className="flex justify-between text-lg font-bold text-neutral-950 pt-1">
              <span>{t("checkout.totalLabel")}</span>
              <span className="tabular-nums">${total.toFixed(2)}</span>
            </div>
          </div>

          <button
            type="submit"
            disabled={submitting}
            className="w-full mt-6 py-3.5 px-5 rounded-xl bg-gradient-to-b from-neutral-800 to-neutral-950 hover:from-neutral-700 hover:to-neutral-900 disabled:opacity-60 text-white text-sm font-semibold shadow-[inset_0_1px_0_rgba(255,255,255,0.16),0_2px_8px_rgba(0,0,0,0.18)] transition cursor-pointer"
          >
            {submitting
              ? "Placing Order..."
              : `${t("checkout.placeOrder")} · $${total.toFixed(2)}`}
          </button>
        </aside>
      </form>
    </section>
  );
}
