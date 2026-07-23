import React from "react";
import Footer from "./Footer";

export default function About() {
  return (
    <div className="pt-30 w-screen">

      {/* Hero Section */}
      <section className="shadow bg-gradient-to-r from-green-900 to-green-500 text-white py-20 px-10 text-center">
        <h1 className="text-5xl font-semibold text-black mb-5">
          About Bazar
        </h1>

        <p className="max-w-2xl mx-auto text-lg text-gray-200">
          Bazar is your trusted online shopping destination. We provide
          quality products, affordable prices, and a simple shopping
          experience for everyone.
        </p>
      </section>


      {/* About Content */}
      <section className="max-w-6xl mx-auto py-16 px-10">

        <div className="grid md:grid-cols-2 gap-12 items-center">

          {/* Left */}
          <div>
            <h2 className="text-3xl font-bold text-green-900 mb-5">
              Who We Are
            </h2>

            <p className="text-gray-600 leading-7 mb-4">
              Bazar is an e-commerce platform designed to make online
              shopping easy, fast, and convenient. Customers can explore
              products from different categories and find what they need
              in one place.
            </p>

            <p className="text-gray-600 leading-7">
              Our goal is to provide our customers with a reliable shopping
              experience while offering quality products at competitive
              prices.
            </p>
          </div>


          {/* Right */}
          <div className="bg-gray-100 rounded-2xl p-10 shadow-sm">

            <h2 className="text-2xl font-bold text-green-900 mb-6">
              Why Choose Bazar?
            </h2>

            <div className="space-y-5">

              <div>
                <h3 className="font-bold text-lg">
                  ✓ Quality Products
                </h3>
                <p className="text-gray-500">
                  We focus on providing reliable and quality products.
                </p>
              </div>

              <div>
                <h3 className="font-bold text-lg">
                  ✓ Fast Shopping
                </h3>
                <p className="text-gray-500">
                  Find and purchase your favorite products easily.
                </p>
              </div>

              <div>
                <h3 className="font-bold text-lg">
                  ✓ Secure Shopping
                </h3>
                <p className="text-gray-500">
                  We provide a safe and trusted shopping experience.
                </p>
              </div>

            </div>

          </div>

        </div>

      </section>


      {/* Mission */}
      <section className="bg-gray-100 py-16 px-10 text-center">

        <h2 className="text-3xl font-bold text-green-900 mb-5">
          Our Mission
        </h2>

        <p className="max-w-3xl mx-auto text-gray-600 leading-7">
          Our mission is to make online shopping accessible and convenient
          by connecting customers with a wide range of products while
          maintaining quality, affordability, and customer satisfaction.
        </p>

      </section>


      {/* Statistics */}
      <section className="max-w-5xl mx-auto py-16 px-10">

        <div className="grid grid-cols-3 gap-8 text-center">

          <div>
            <h2 className="text-4xl font-bold text-green-900">
              1000+
            </h2>
            <p className="text-gray-500 mt-2">
              Products
            </p>
          </div>

          <div>
            <h2 className="text-4xl font-bold text-green-900">
              500+
            </h2>
            <p className="text-gray-500 mt-2">
              Happy Customers
            </p>
          </div>

          <div>
            <h2 className="text-4xl font-bold text-green-900">
              20+
            </h2>
            <p className="text-gray-500 mt-2">
              Product Categories
            </p>
          </div>

        </div>

      </section>
      <Footer />

    </div>
  );
}