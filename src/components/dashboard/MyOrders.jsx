import { useEffect, useState } from "react";
import { onAuthStateChanged } from "firebase/auth";
import { Link } from "react-router-dom";
import { useLanguage } from "../context/LanguageContext";
import { auth } from "../firebase";
import { getMyOrdersApi } from "../../api/client";

const STEP_KEYS = ["confirmed", "shipping", "delivered"];
const STATUS_STEP = {
  confirmed: 1,
  shipping: 2,
  delivered: 3,
  cancelled: 0,
};

function formatDate(iso) {
  if (!iso) return "";
  return new Date(iso).toLocaleDateString("en-GB", {
    day: "2-digit",
    month: "short",
    year: "numeric",
  });
}

export default function MyOrders() {
  const { t } = useLanguage();
  const [user, setUser] = useState(auth.currentUser);
  const [orders, setOrders] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");
  const [selectedOrder, setSelectedOrder] = useState(null);

  useEffect(() => {
    const unsubscribe = onAuthStateChanged(auth, async (currentUser) => {
      setUser(currentUser);
      if (!currentUser) {
        setOrders([]);
        setLoading(false);
        return;
      }

      setLoading(true);
      setError("");
      try {
        const list = await getMyOrdersApi();
        setOrders(list);
      } catch (err) {
        setError(err.message || "Failed to load orders");
      } finally {
        setLoading(false);
      }
    });

    return () => unsubscribe();
  }, []);

  const badgeClass = (status) => {
    if (status === "delivered") {
      return "bg-emerald-50 text-emerald-700 border border-emerald-200/60";
    }
    if (status === "cancelled") {
      return "bg-rose-50 text-rose-700 border border-rose-200/60";
    }
    return "bg-amber-50 text-amber-700 border border-amber-200/60";
  };

  const badgeLabel = (status) => {
    if (status === "delivered") return t("dashboard.statusDelivered");
    if (status === "shipping") return t("dashboard.statusInTransit");
    if (status === "cancelled") return "Cancelled";
    return "Confirmed";
  };

  return (
    <div className="space-y-5">
      <div className="bg-white border border-neutral-200/80 shadow-[0_4px_24px_rgba(15,23,42,0.04)] rounded-[24px] p-5 sm:p-7">
        <h2 className="text-xl font-bold text-neutral-950">
          {t("dashboard.yourOrders")}
        </h2>
        <p className="text-sm text-neutral-500 mt-1">
          {t("dashboard.ordersSubtitle")}
        </p>
      </div>

      {!user ? (
        <div className="bg-white border border-neutral-200/80 rounded-[24px] p-8 text-center">
          <p className="text-sm text-neutral-600 mb-4">
            Sign in to view your order history and delivery status.
          </p>
          <Link
            to="/login?redirect=/dashboard/orders"
            className="inline-flex px-5 py-2.5 rounded-xl bg-neutral-950 text-white text-sm font-semibold"
          >
            Sign In
          </Link>
        </div>
      ) : loading ? (
        <div className="bg-white border border-neutral-200/80 rounded-[24px] p-8 text-center text-sm text-neutral-500">
          Loading your orders...
        </div>
      ) : error ? (
        <div className="bg-rose-50 border border-rose-200 rounded-[24px] p-5 text-sm text-rose-700 font-medium">
          {error}
        </div>
      ) : orders.length === 0 ? (
        <div className="bg-white border border-neutral-200/80 rounded-[24px] p-8 text-center">
          <p className="text-base font-bold text-neutral-900">No orders yet</p>
          <p className="text-sm text-neutral-500 mt-1 mb-5">
            Once you place an order, it will appear here with live tracking.
          </p>
          <Link
            to="/products"
            className="inline-flex px-5 py-2.5 rounded-xl bg-[#F04E23] hover:bg-[#d94118] text-white text-sm font-semibold transition"
          >
            Browse Products
          </Link>
        </div>
      ) : (
        <div className="space-y-4">
          {orders.map((order) => {
            const itemCount = (order.items || []).reduce(
              (sum, i) => sum + (i.quantity || 1),
              0
            );
            const currentStep = STATUS_STEP[order.status] ?? 1;

            return (
              <article
                key={order._id}
                className="bg-white border border-neutral-200/80 shadow-[0_4px_24px_rgba(15,23,42,0.04)] rounded-[24px] p-5 sm:p-6 flex flex-col lg:flex-row lg:items-center justify-between gap-6"
              >
                {/* Left Metadata */}
                <div>
                  <div className="flex items-center gap-2.5 flex-wrap">
                    <h3 className="text-base font-bold text-neutral-950 tabular-nums">
                      {order.orderCode}
                    </h3>
                    <span
                      className={`text-xs font-semibold px-3 py-1 rounded-full ${badgeClass(
                        order.status
                      )}`}
                    >
                      {badgeLabel(order.status)}
                    </span>
                  </div>
                  <p className="text-xs sm:text-sm text-neutral-500 mt-2">
                    {t("dashboard.placedOn")}{" "}
                    <span className="font-medium text-neutral-800">
                      {formatDate(order.createdAt)}
                    </span>{" "}
                    · {itemCount}{" "}
                    {itemCount === 1
                      ? t("common.itemLowerSingular")
                      : t("common.itemLowerPlural")}
                  </p>
                </div>

                {/* Tracking Steps */}
                <div className="flex items-center gap-2 sm:gap-3 flex-wrap">
                  {order.status === "cancelled" ? (
                    <span className="inline-flex items-center gap-1.5 text-xs font-semibold px-3 py-1.5 rounded-full bg-rose-50 text-rose-700 border border-rose-200/60">
                      Order Cancelled
                    </span>
                  ) : (
                    STEP_KEYS.map((key, idx) => {
                      const stepIndex = idx + 1;
                      const done = currentStep >= stepIndex;
                      return (
                        <div
                          key={key}
                          className="flex items-center gap-2 sm:gap-3"
                        >
                          <span
                            className={`inline-flex items-center gap-1.5 text-xs font-semibold px-3 py-1.5 rounded-full ${
                              done
                                ? "bg-neutral-950 text-white"
                                : "bg-neutral-100 text-neutral-400"
                            }`}
                          >
                            <span>{done ? "✓" : "○"}</span>
                            {t(`dashboard.trackingSteps.${key}`)}
                          </span>
                          {idx < STEP_KEYS.length - 1 && (
                            <span className="hidden sm:block w-5 border-t border-neutral-200" />
                          )}
                        </div>
                      );
                    })
                  )}
                </div>

                {/* Total & CTA */}
                <div className="flex lg:flex-col items-center lg:items-end justify-between gap-2 pt-3 lg:pt-0 border-t lg:border-t-0 border-neutral-100">
                  <div className="lg:text-right">
                    <p className="text-xs text-neutral-400">
                      {t("dashboard.totalAmount")}
                    </p>
                    <p className="text-xl font-bold text-neutral-950 tabular-nums">
                      ${Number(order.totalAmount || 0).toFixed(2)}
                    </p>
                  </div>
                  <button
                    type="button"
                    onClick={() => setSelectedOrder(order)}
                    className="px-4 py-2 rounded-xl border border-neutral-200 bg-white hover:bg-neutral-50 text-neutral-900 text-xs sm:text-sm font-semibold transition cursor-pointer"
                  >
                    {t("dashboard.viewDetails")}
                  </button>
                </div>
              </article>
            );
          })}
        </div>
      )}

      {/* Order Detail Modal */}
      {selectedOrder && (
        <div
          className="fixed inset-0 z-50 bg-neutral-950/50 backdrop-blur-xs flex items-center justify-center p-4"
          onClick={() => setSelectedOrder(null)}
        >
          <div
            className="bg-white rounded-[24px] border border-neutral-200/80 shadow-2xl w-full max-w-lg p-6 max-h-[85vh] overflow-y-auto"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="flex items-start justify-between gap-3 mb-4">
              <div>
                <h3 className="text-lg font-bold text-neutral-950">
                  {selectedOrder.orderCode}
                </h3>
                <p className="text-xs text-neutral-500">
                  Placed on {formatDate(selectedOrder.createdAt)}
                </p>
              </div>
              <button
                type="button"
                onClick={() => setSelectedOrder(null)}
                className="w-8 h-8 rounded-full bg-neutral-100 hover:bg-neutral-200 text-neutral-700 font-bold cursor-pointer"
              >
                ×
              </button>
            </div>

            <div className="p-3.5 rounded-2xl bg-[#F6F6F7] text-xs space-y-1 mb-4">
              <p className="font-semibold text-neutral-900">
                Shipping to: {selectedOrder.shipping?.fullName}
              </p>
              <p className="text-neutral-600">
                {selectedOrder.shipping?.address}, {selectedOrder.shipping?.city}
              </p>
              <p className="text-neutral-600">
                Phone: {selectedOrder.shipping?.phone} · Payment:{" "}
                {selectedOrder.paymentMethod === "card"
                  ? "Card"
                  : "Cash on Delivery"}
              </p>
            </div>

            <div className="divide-y divide-neutral-100">
              {(selectedOrder.items || []).map((item, idx) => (
                <div
                  key={`${item.productId}-${idx}`}
                  className="py-3 flex items-center justify-between gap-3 text-sm"
                >
                  <div>
                    <p className="font-semibold text-neutral-900">
                      {item.title}
                    </p>
                    <p className="text-xs text-neutral-500">
                      Qty: {item.quantity} · Size: {item.size}
                    </p>
                  </div>
                  <p className="font-bold text-neutral-950 tabular-nums">
                    ${(Number(item.unitPrice) * Number(item.quantity)).toFixed(2)}
                  </p>
                </div>
              ))}
            </div>

            <div className="mt-4 pt-3 border-t border-neutral-200 flex justify-between text-base font-bold text-neutral-950">
              <span>Total</span>
              <span className="tabular-nums">
                ${Number(selectedOrder.totalAmount || 0).toFixed(2)}
              </span>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
