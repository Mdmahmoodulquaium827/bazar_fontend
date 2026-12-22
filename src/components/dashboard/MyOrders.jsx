import { useLanguage } from "../context/LanguageContext";

const ORDERS = [
  {
    id: "ORD-01",
    date: "25 July 2026",
    items: 3,
    total: 129.99,
    status: "Delivered",
    step: 3,
  },
  {
    id: "ORD-07",
    date: "28 July 2026",
    items: 1,
    total: 45.5,
    status: "In Transit",
    step: 2,
  },
];

const STEP_KEYS = ["confirmed", "shipping", "delivered"];

export default function MyOrders() {
  const { t } = useLanguage();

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

      <div className="space-y-4">
        {ORDERS.map((order) => (
          <article
            key={order.id}
            className="bg-white border border-neutral-200/80 shadow-[0_4px_24px_rgba(15,23,42,0.04)] rounded-[24px] p-5 sm:p-6 flex flex-col lg:flex-row lg:items-center justify-between gap-6"
          >
            {/* Left Metadata */}
            <div>
              <div className="flex items-center gap-2.5 flex-wrap">
                <h3 className="text-base font-bold text-neutral-950 tabular-nums">
                  {order.id}
                </h3>
                <span
                  className={`text-xs font-semibold px-3 py-1 rounded-full ${
                    order.status === "Delivered"
                      ? "bg-emerald-50 text-emerald-700 border border-emerald-200/60"
                      : "bg-amber-50 text-amber-700 border border-amber-200/60"
                  }`}
                >
                  {order.status === "Delivered"
                    ? t("dashboard.statusDelivered")
                    : t("dashboard.statusInTransit")}
                </span>
              </div>
              <p className="text-xs sm:text-sm text-neutral-500 mt-2">
                {t("dashboard.placedOn")}{" "}
                <span className="font-medium text-neutral-800">
                  {order.date}
                </span>{" "}
                · {order.items}{" "}
                {order.items === 1
                  ? t("common.itemLowerSingular")
                  : t("common.itemLowerPlural")}
              </p>
            </div>

            {/* Tracking Steps */}
            <div className="flex items-center gap-2 sm:gap-3 flex-wrap">
              {STEP_KEYS.map((key, idx) => {
                const stepIndex = idx + 1;
                const done = order.step >= stepIndex;
                return (
                  <div key={key} className="flex items-center gap-2 sm:gap-3">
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
              })}
            </div>

            {/* Total & CTA */}
            <div className="flex lg:flex-col items-center lg:items-end justify-between gap-2 pt-3 lg:pt-0 border-t lg:border-t-0 border-neutral-100">
              <div className="lg:text-right">
                <p className="text-xs text-neutral-400">
                  {t("dashboard.totalAmount")}
                </p>
                <p className="text-xl font-bold text-neutral-950 tabular-nums">
                  ${order.total.toFixed(2)}
                </p>
              </div>
              <button
                type="button"
                className="px-4 py-2 rounded-xl border border-neutral-200 bg-white hover:bg-neutral-50 text-neutral-900 text-xs sm:text-sm font-semibold transition cursor-pointer"
              >
                {t("dashboard.viewDetails")}
              </button>
            </div>
          </article>
        ))}
      </div>
    </div>
  );
}
