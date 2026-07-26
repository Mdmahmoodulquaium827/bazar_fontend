import React, { useContext } from 'react'
import { Link } from 'react-router-dom'
import Footer from '../Footer'
import { CartContext } from '../context/CartContext'
import { auth } from "../firebase";
import { useNavigate } from "react-router-dom";

import empty_box from "../../assets/image/empty_green_box.png";

export default function Cards() {

  const { cart, setCart } = useContext(CartContext);
  const navigate = useNavigate();

    const increase = (id) => {
    setCart(
        cart.map((item) =>
        item.id === id
            ? { ...item, quantity: (item.quantity || 1) + 1 }
            : item
        )
    );
    };

    const decrease = (id) => {
    setCart(
        cart.map((item) =>
        item.id === id && (item.quantity || 1) > 1
            ? { ...item, quantity: (item.quantity || 1) - 1 }
            : item
        )
    );
    };

    const handleCheckout = () => {

    if (auth.currentUser) {
      // User is logged in
      navigate("/checkout");
    } else {
      // User is not logged in
      navigate("/login?redirect=/checkout");
    }

  };

  return (
    <div className=" w-screen">

      {cart.length === 0 ? (

        // Empty Cart
        <div className="grid place-items-center pb-10 pt-50">

          <div className="border w-50 grid place-items-center rounded-xl border-gray-200 bg-gray-200 shadow">
            <img
              className="w-40 h-40 my-2 mx-2 rounded-full"
              src={empty_box}
              alt="logo"
            />
          </div>

          <h1 className="text-4xl font-bold text-black">
            Your cart is empty
          </h1>

          <p className="text-gray-400 pb-5">
            Looks like you haven't added anything to your cart yet.
          </p>

          <Link to="/products">
            <button className="w-60 py-3 rounded-xl text-white font-semibold bg-gradient-to-r from-green-900 to-green-300">
             ← Continue Shopping
            </button>
          </Link>

        </div>

      ) : (

  <div className="px-10 pb-10 pt-32">

    {/* Heading */}
    <h1 className="text-4xl font-bold text-green-900">
      Shopping Cart
    </h1>

    <p className="text-gray-500 mt-2">
      You have {cart.length} item in your cart.
    </p>

    <hr className="my-8 border-gray-200" />


    {/* Cart Content */}
    <div className="flex gap-10">

      {/* Left Side - Products */}
      <div className="flex-1">

        {cart.map((item) => (

          <div
            key={item.id}
            className="flex items-center justify-between
                       border border-gray-200
                       rounded-2xl p-6 mb-5 shadow-sm"
          >

            {/* Product */}
            <div className="flex items-center gap-5">

              <div className="w-24 h-24 bg-gray-100 rounded-xl
                              flex items-center justify-center">

                <img
                  src={item.image}
                  alt={item.name}
                  className="w-20 h-20 object-contain"
                />

              </div>

              <div>
                <h2 className="text-xl font-bold">
                  {item.name}
                </h2>

                <p className="text-gray-400">
                  Product
                </p>
              </div>

            </div>


            {/* Quantity */}
            <div className="flex items-center gap-5 border
                            border-gray-200 rounded-xl px-5 py-3">

              <button onClick={() => decrease(item.id)}>
                -
                </button>

                <span className="font-bold">
                {item.quantity || 1}
                </span>

                <button onClick={() => increase(item.id)}>
                +
            </button>
            </div>


            {/* Price */}
            <div>
              <p className="text-xl font-bold">
                ${item.price}
              </p>
            </div>


            {/* Delete */}
           <button
                onClick={() => {
                    setCart(cart.filter((product) => product.id !== item.id))
                }}
                className="text-red-500 text-md hover:bg-gray-200 rounded-xl w-20"
                >
                Delete
            </button>

          </div>

        ))}

      </div>


      {/* Right Side - Order Summary */}
      <div className="w-80 bg-gray-50 rounded-2xl p-7">

        <h2 className="text-2xl font-bold mb-8 pl-10">
          Order Summary
        </h2>

        <div className="flex justify-between mb-5">
          <p>Subtotal ({cart.length} item)</p>
          <p className="font-bold">
            ${cart.reduce((total, item) => total + item.price, 0).toFixed(2)}
          </p>
        </div>

        <div className="flex justify-between mb-5">
          <p>Shipping Fees</p>
          <p className="text-green-600 font-bold">
            FREE
          </p>
        </div>

        <div className="flex justify-between mb-5">
          <p>Estimated Tax</p>
          <p className="font-bold">$0</p>
        </div>

        <hr className="my-6" />

        <div className="flex justify-between items-center">

          <p className="text-xl font-bold">
            Total Amount
          </p>

          <p className="text-2xl font-bold">
            ${cart.reduce(
                (total, item) => total + item.price * (item.quantity || 1),
                0
                ).toFixed(2)}
          </p>

        </div>

        <button
        onClick={handleCheckout}
        className="w-full bg-gray-900 text-white
                  font-bold py-4 rounded-xl mt-8
                  hover:bg-gray-700"
      >
        Proceed to Checkout
      </button>

        <Link to="/products">
          <button
            className="w-full border border-gray-300 bg-green-700 text-white hover:bg-green-600
                       font-semibold py-4 rounded-xl mt-4"
          >
            ← Back to Shop
          </button>
        </Link>

      </div>

    </div>

  </div>

)}

      <Footer />

    </div>
  )
}