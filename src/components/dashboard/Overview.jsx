import { useContext, useEffect, useState } from "react";
import { onAuthStateChanged } from "firebase/auth";
import { CartContext } from "../context/CartContext";
import { useLanguage } from "../context/LanguageContext";
import { auth } from "../firebase";

const RECENT_ORDERS = [
  {
    id: "#ORD001",
    product: "iPhone 17 Pro",
    price: 999,
    status: "Delivered",
  },
  {
    id: "#ORD002",
    product: "Perfume",
    price: 100,
    status: "Pending",
  },
];

export default function Overview() {
  const { cart } = useContext(CartContext);
  const { t } = useLanguage();
  const [user, setUser] = useState(null);

  useEffect(() => {
    const unsubscribe = onAuthStateChanged(auth, (currentUser) => {
      setUser(currentUser);
    });
    return () => unsubscribe();
  }, []);

  const userName = user?.displayName
    ? user.displayName.split(" ")[0]
    : t("dashboard.guestShopper");

  const cartItemCount = cart.reduce((sum, item) => sum + (item.quantity || 1), 0);

  const stats = [
    { title: t("dashboard.stats.totalOrders"), value: "12" },
    { title: t("dashboard.stats.pending"), value: "2" },
    { title: t("dashboard.stats.delivered"), value: "9" },
    { title: t("dashboard.stats.totalSpent"), value: "$1,250" },
    { title: t("dashboard.stats.cartItems"), value: String(cartItemCount) },
  ];

  return (
    <div className="space-y-6">
      {/* Greeting Card */}
      <div className="bg-white border border-neutral-200/80 shadow-[0_4px_24px_rgba(15,23,42,0.04)] rounded-[24px] p-6 sm:p-7">
        <h2 className="text-xl sm:text-2xl font-bold text-neutral-950">
          {t("dashboard.welcomeBack")}, {userName}!
        </h2>
        <p className="text-sm text-neutral-500 mt-1">
          {t("dashboard.overviewSubtitle")}
        </p>
      </div>

      {/* Stats Grid */}
      <div className="grid grid-cols-2 sm:grid-cols-3 xl:grid-cols-5 gap-4">
        {stats.map((stat) => (
          <div
            key={stat.title}
            className="bg-white border border-neutral-200/80 shadow-[0_4px_20px_rgba(15,23,42,0.03)] rounded-[22px] p-5"
          >
            <p className="text-xs sm:text-sm font-medium text-neutral-500">
              {stat.title}
            </p>
            <p className="text-2xl sm:text-3xl font-bold text-neutral-950 mt-2 tabular-nums">
              {stat.value}
            </p>
          </div>
        ))}
      </div>

      {/* Recent Orders Table */}
      <div className="bg-white border border-neutral-200/80 shadow-[0_4px_24px_rgba(15,23,42,0.04)] rounded-[24px] p-5 sm:p-7">
        <h3 className="text-lg font-bold text-neutral-950 mb-4">
          {t("dashboard.recentOrders")}
        </h3>
        <div className="overflow-x-auto">
          <table className="w-full text-left text-sm min-w-[460px]">
            <thead>
              <tr className="border-b border-neutral-200/80 text-xs uppercase tracking-wider text-neutral-400">
                <th className="py-3 font-semibold">
                  {t("dashboard.tableHeaders.product")}
                </th>
                <th className="py-3 font-semibold">
                  {t("dashboard.tableHeaders.orderId")}
                </th>
                <th className="py-3 font-semibold">
                  {t("dashboard.tableHeaders.price")}
                </th>
                <th className="py-3 font-semibold">
                  {t("dashboard.tableHeaders.status")}
                </th>
              </tr>
            </thead>
            <tbody className="divide-y divide-neutral-100">
              {RECENT_ORDERS.map((order) => (
                <tr key={order.id}>
                  <td className="py-4 font-semibold text-neutral-900">
                    {order.product}
                  </td>
                  <td className="py-4 text-neutral-500 tabular-nums">
                    {order.id}
                  </td>
                  <td className="py-4 font-semibold text-neutral-900 tabular-nums">
                    ${order.price.toFixed(2)}
                  </td>
                  <td className="py-4">
                    <span
                      className={`inline-flex px-3 py-1 rounded-full text-xs font-semibold ${
                        order.status === "Delivered"
                          ? "bg-emerald-50 text-emerald-700 border border-emerald-200/60"
                          : "bg-amber-50 text-amber-700 border border-amber-200/60"
                      }`}
                    >
                      {order.status === "Delivered"
                        ? t("dashboard.statusDelivered")
                        : t("dashboard.statusPending")}
                    </span>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
}
