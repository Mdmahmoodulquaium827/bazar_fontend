import React from 'react'

export default function MyOrders() {
  const orders = [
    {
      id: "ORD-01",
      date: "25 July 2026",
      items: 3,
      total: 129.99,
      status: "Delivered",
    },
    {
      id: "ORD-07",
      date: "28 July 2026",
      items: 1,
      total: 45.50,
      status: "In Transit",
    },
  ];
  return (
    <div className="">
      <div className="min-h-screen bg-gradient-to-r from-green-900 to-green-500 text-white pt-10 pb-15 px-10 w-full rounded-xl shadow ">

        <div className="max-w-6xl mx-auto">

          {/* Heading */}
          <div className="flex items-center gap-4 pb-7 border-b border-slate-800">

            <div className="w-14 h-14 rounded-xl bg-black flex items-center justify-center text-2xl">
              📋
            </div>

            <div>
              <h1 className="text-3xl font-bold">
                Your Orders
              </h1>

              <p className="text-gray-300">
                Track and manage your recent store purchases
              </p>
            </div>

          </div>


          {/* Orders */}
          <div className="mt-12 space-y-7">

            {orders.map((order) => (

              <div
                key={order.id}
                className="border border-slate-700 rounded-2xl p-7
                          flex items-center justify-between bg-black"
              >

                {/* Left Side */}
                <div className="w-1/4">

                  <div className="flex items-center gap-3">

                    <h2 className="font-bold">
                      {order.id}
                    </h2>

                    <span
                      className={`text-sm px-3 py-1 rounded-full ${
                        order.status === "Delivered"
                          ? "bg-green-900 text-green-400"
                          : "bg-yellow-900 text-yellow-400"
                      }`}
                    >
                      {order.status}
                    </span>

                  </div>

                  <p className="text-slate-400 mt-4">
                    Placed on:{" "}
                    <span className="text-white font-semibold">
                      {order.date}
                    </span>
                  </p>

                  <p className="text-slate-400 mt-3">
                    Total Items:{" "}
                    <span className="text-white">
                      {order.items}
                    </span>
                  </p>

                </div>


                {/* Order Tracking */}
                <div className="flex items-center gap-5">

                  {/* Confirmed */}
                  <div className="flex items-center gap-2 text-purple-400">
                    <span>✓</span>
                    <span>Confirmed</span>
                  </div>

                  <div className="w-10 border-t border-slate-700"></div>


                  {/* Shipping */}
                  <div
                    className={`flex items-center gap-2 ${
                      order.status === "In Transit"
                        ? "text-yellow-400"
                        : "text-purple-400"
                    }`}
                  >
                    <span>▣</span>
                    <span>Shipping</span>
                  </div>

                  <div className="w-10 border-t border-slate-700"></div>


                  {/* Delivered */}
                  <div
                    className={`flex items-center gap-2 ${
                      order.status === "Delivered"
                        ? "text-green-400"
                        : "text-slate-600"
                    }`}
                  >
                    <span>✓</span>
                    <span>Delivered</span>
                  </div>

                </div>


                {/* Right Side */}
                <div className="text-right">

                  <p className="text-slate-400">
                    Total Amount
                  </p>

                  <p className="text-2xl font-bold text-white">
                    ${order.total.toFixed(2)}
                  </p>

                  <button
                    className="mt-4 px-5 py-3 bg-slate-800
                              hover:bg-slate-700 rounded-xl font-semibold"
                  >
                    View Details
                  </button>

                </div>

              </div>

            ))}

          </div>

        </div>

    </div>
    </div>
  )
}