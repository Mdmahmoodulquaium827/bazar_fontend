import { useContext, useEffect, useState } from "react";
import { onAuthStateChanged } from "firebase/auth";
import { CartContext } from "../context/CartContext";
import { useLanguage } from "../context/LanguageContext";
import { auth } from "../firebase";
import { getMyOrdersApi } from "../../api/client";

export default function Overview() {
  const { cart } = useContext(CartContext);
  const { t } = useLanguage();
  const [user, setUser] = useState(null);
  const [orders, setOrders] = useState([]);

  useEffect(() => {
    const unsubscribe = onAuthStateChanged(auth, async (currentUser) => {
      setUser(currentUser);
      if (!currentUser) {
        setOrders([]);
        return;
      }
      try {
        const list = await getMyOrdersApi();
        setOrders(list);
      } catch {
        setOrders([]);
      }
    });
    return () => unsubscribe();
  }, []);

  const userName = user?.displayName
    ? user.displayName.split(" ")[0]
    : user?.email
      ? user.email.split("@")[0]
      : t("dashboard.guestShopper");

  const cartItemCount = cart.reduce((sum, item) => sum + (item.quantity || 1), 0);
  const pendingCount = orders.filter(
    (o) => o.status === "confirmed" || o.status === "shipping"
  ).length;
  const deliveredCount = orders.filter((o) => o.status === "delivered").length;
  const totalSpent = orders
    .filter((o) => o.status !== "cancelled")
    .reduce((sum, o) => sum + Number(o.totalAmount || 0), 0);

  const stats = [
    { title: t("dashboard.stats.totalOrders"), value: String(orders.length) },
    { title: t("dashboard.stats.pending"), value: String(pendingCount) },
    { title: t("dashboard.stats.delivered"), value: String(deliveredCount) },
    {
      title: t("dashboard.stats.totalSpent"),
      value: `$${totalSpent.toFixed(0)}`,
    },
    { title: t("dashboard.stats.cartItems"), value: String(cartItemCount) },
  ];

  const recentOrders = orders.slice(0, 5);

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
        {recentOrders.length === 0 ? (
          <p className="text-sm text-neutral-500 py-4">
            {user
              ? "You have not placed any orders yet."
              : "Sign in to see your recent orders."}
          </p>
        ) : (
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
                {recentOrders.map((order) => {
                  const firstTitle = order.items?.[0]?.title || "Order";
                  const extra =
                    (order.items?.length || 0) > 1
                      ? ` +${order.items.length - 1} more`
                      : "";
                  return (
                    <tr key={order._id}>
                      <td className="py-4 font-semibold text-neutral-900">
                        {firstTitle}
                        <span className="text-neutral-400 font-normal text-xs">
                          {extra}
                        </span>
                      </td>
                      <td className="py-4 text-neutral-500 tabular-nums">
                        {order.orderCode}
                      </td>
                      <td className="py-4 font-semibold text-neutral-900 tabular-nums">
                        ${Number(order.totalAmount || 0).toFixed(2)}
                      </td>
                      <td className="py-4">
                        <span
                          className={`inline-flex px-3 py-1 rounded-full text-xs font-semibold ${
                            order.status === "delivered"
                              ? "bg-emerald-50 text-emerald-700 border border-emerald-200/60"
                              : order.status === "cancelled"
                                ? "bg-rose-50 text-rose-700 border border-rose-200/60"
                                : "bg-amber-50 text-amber-700 border border-amber-200/60"
                          }`}
                        >
                          {order.status === "delivered"
                            ? t("dashboard.statusDelivered")
                            : order.status === "cancelled"
                              ? "Cancelled"
                              : order.status === "shipping"
                                ? t("dashboard.statusInTransit")
                                : t("dashboard.statusPending")}
                        </span>
                      </td>
                    </tr>
                  );
                })}
              </tbody>
            </table>
          </div>
        )}
      </div>
    </div>
  );
}
