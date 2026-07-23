import React, { useContext } from "react";
import { CartContext } from "./context/CartContext";

export default function ProductCardBtn({ product }) {

  const { cart, setCart } = useContext(CartContext);

  // Find this product in cart
  const cartItem = cart.find((item) => item.id === product.id);

  // Quantity comes directly from cart
  const count = cartItem?.quantity || 0;

  const increase = () => {

    if (cartItem) {
      setCart(
        cart.map((item) =>
          item.id === product.id
            ? { ...item, quantity: (item.quantity || 1) + 1 }
            : item
        )
      );
    } else {
      setCart([
        ...cart,
        {
          ...product,
          quantity: 1
        }
      ]);
    }

  };

  const decrease = () => {

    if (count === 1) {
      setCart(
        cart.filter((item) => item.id !== product.id)
      );
    } else {
      setCart(
        cart.map((item) =>
          item.id === product.id
            ? { ...item, quantity: item.quantity - 1 }
            : item
        )
      );
    }

  };

  return (
    <div>

      {count === 0 ? (

        <button
          onClick={increase}
          className="bg-gradient-to-r from-green-900 to-green-500 text-white text-sm px-11 py-2 rounded-4xl mt-3 hover:bg-green-700"
        >
          Add to Cart
        </button>

      ) : (

        <div className="flex items-center justify-between bg-green-900 text-white px-6 py-3 rounded-2xl w-44">

          <button onClick={decrease}>
            -
          </button>

          <span className="font-bold">
            {count}
          </span>

          <button onClick={increase}>
            +
          </button>

        </div>

      )}

    </div>
  );
}