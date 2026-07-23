import React, { useContext } from "react";
import { CartContext } from "../context/CartContext";
import { auth } from "../firebase";

export default function Overview() {

  const { cart } = useContext(CartContext);
  const user = auth.currentUser;

  // Get user's first name
  const userName = user?.displayName
    ? user.displayName.split(" ")[0]
    : "User";

  // Example order data
  const recentOrders = [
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

  return (
    <div className="p-10 w-full pt-0 ">

      {/* Header */}
      <div className="mb-10">
        

        <h2 className="text-2xl font-semibold mt-6">
          Welcome back, {userName}!
        </h2>

        <p className="text-gray-500 mt-2">
          Here's an overview of your shopping activity.
        </p>
      </div>

      {/* Dashboard Cards */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-10">

        <DashboardCard
          title="Total Orders"
          value="12"
        />

        <DashboardCard
          title="Pending"
          value="2"
        />

        <DashboardCard
          title="Delivered"
          value="9"
        />

        <DashboardCard
          title="Total Spent"
          value="$1,250"
        />

        <DashboardCard
          title="Cart Items"
          value={cart.length}
        />

      </div>

      {/* Recent Orders */}
      <div className="bg-white border border-gray-200 rounded-xl shadow-sm p-6">

        <h2 className="text-2xl font-bold text-green-900 mb-6">
          Recent Orders
        </h2>

        <div className="overflow-x-auto">
          <table className="w-full text-left">

            <thead>
              <tr className="border-b border-gray-300">
                <th className="py-4">Product</th>
                <th className="py-4">Order ID</th>
                <th className="py-4">Price</th>
                <th className="py-4">Status</th>
              </tr>
            </thead>

            <tbody>

              {recentOrders.map((order) => (

                <tr
                  key={order.id}
                  className="border-b border-gray-200"
                >

                  <td className="py-4">
                    {order.product}
                  </td>

                  <td className="py-4">
                    {order.id}
                  </td>

                  <td className="py-4">
                    ${order.price}
                  </td>

                  <td className="py-4">

                    <span
                      className={`px-3 py-1 rounded-full text-sm ${
                        order.status === "Delivered"
                          ? "bg-green-100 text-green-700"
                          : "bg-yellow-100 text-yellow-700"
                      }`}
                    >
                      {order.status}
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


// Reusable Dashboard Card
function DashboardCard({ title, value }) {

  return (
    <div
      className="bg-white border border-gray-200
                 rounded-xl shadow-sm p-6
                 hover:shadow-md transition"
    >

      <p className="text-gray-500 text-lg">
        {title}
      </p>

      <h3 className="text-3xl font-bold text-green-800 mt-3">
        {value}
      </h3>

    </div>
  );
}