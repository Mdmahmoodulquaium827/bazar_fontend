import React from "react";
import { useContext } from "react";
import { CartContext } from "../context/CartContext";

export default function Checkout() {

  const { cart } = useContext(CartContext);

  const total = cart.reduce(
    (sum, item) => sum + item.price * (item.quantity || 1),
    0
  );

  return (
    <div className="min-h-screen pt-40 px-10">

      <h1 className="text-4xl font-bold text-green-900 mb-8 text-center ml-50">
        Checkout
      </h1>

      <div className="bg-gray-100 p-8 rounded-2xl max-w-2xl ml-60">

        <h2 className="text-2xl font-bold mb-5">
          Order Summary
        </h2>

        {cart.map((item) => (
          <div
            key={item.id}
            className="flex justify-between border-b py-3"
          >
            <p>
              {item.name} × {item.quantity || 1}
            </p>

            <p>
              ${(item.price * (item.quantity || 1)).toFixed(2)}
            </p>
          </div>
        ))}

        <div className="flex justify-between mt-6 text-xl font-bold">
          <p>Total</p>
          <p>${total.toFixed(2)}</p>
        </div>

        <button className="w-full bg-green-800 hover:bg-green-700 text-white py-3 rounded-xl mt-8 font-bold">
          Place Order
        </button>

      </div>

    </div>
  );
}