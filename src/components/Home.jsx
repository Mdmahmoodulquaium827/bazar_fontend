import React, { useState, useEffect } from 'react'
import Footer from '../components/Footer'
import { Link } from 'react-router-dom'

import { Swiper, SwiperSlide } from "swiper/react";
import { Navigation, Pagination, Autoplay } from "swiper/modules";

import "swiper/css";
import "swiper/css/navigation";
import "swiper/css/pagination";

import hero1 from "../assets/image/Bazar_template.png";
import hero2 from "../assets/image/Bazar_template1.png";
import hero3 from "../assets/image/Bazar_template2.png";

export default function Home() {

    const [products, setProducts] = useState([]);

useEffect(() => {
  fetch("https://dummyjson.com/products?limit=100")
  .then((response) => response.json())
  .then((data) => {

    const selectedProducts = [
      data.products[0],
      data.products[6],
      data.products[11],
      data.products[16],
      data.products[21],
      data.products[30],
      data.products[40],
      data.products[50]
    ];

    setProducts(selectedProducts);
  });
}, []);

  return (
      <div className=" w-screen">
      <main className="pt-30 ">
        <section>
            <div className="flex items-center justify-between gap-10 pt-5 mx-10 ">
                <div>
                    <div className=" h-10 flex items-center gap-2 w-64 rounded-md shadow-md py-5 px-15 text-xl text-gray-600">
                        <img className="w-8 h-10" src="src/assets/image/tshirt+pant.png" alt="vegetable"/>
                        <p>Fashion</p>
                    </div>
                    <div className=" h-10 flex items-center gap-2 w-64 rounded-md shadow-md py-5 px-15 text-xl text-gray-600">
                        <img className="w-8 h-10" src="src/assets/image/Meet_fish_icon.ico" />
                        <p>Groceries</p>
                    </div>
                    <div className=" h-10 flex items-center gap-2 w-64 rounded-md shadow-md py-5 px-15 text-xl text-gray-600">
                        <img className="w-8 h-10" src="src/assets/image/perfume_icon.ico" alt="Perfume"/>
                        <p>Perfume</p>
                    </div>
                    <div className=" h-10 flex items-center gap-2 w-64 rounded-md shadow-md py-5 px-15 text-xl text-gray-600">
                        <img className="w-8 h-10" src="src/assets/image/Furniture_icon.ico" alt="Furniture"/>
                        <p>Furniture</p>
                    </div>
                    <div className=" h-10 flex items-center gap-2 w-64 rounded-md shadow-md py-5 px-15 text-xl text-gray-600">
                        <img className="w-8 h-10" src="src/assets/image/beauty_item_icon.ico" alt="Earphone"/>
                        <p>Beauty</p>
                    </div>
                    <div className=" h-10 flex items-center gap-2 w-64 rounded-md shadow-md py-5 px-15 text-xl text-gray-600">
                        <img className="w-8 h-10" src="src/assets/image/catdogfood_icon.ico" />
                        <p>Food</p>
                    </div>
                </div>
                <div className="w-full">
                    <Swiper
                        modules={[Navigation, Pagination, Autoplay]}
                        navigation
                        pagination={{ clickable: true }}
                        autoplay={{
                        delay: 5000,
                        disableOnInteraction: false,
                        }}
                        loop={true}
                        className="w-[800px] h-64 rounded-md"
                    >
                        <SwiperSlide>
                        <img
                            src={hero1}
                            alt="Hero 1"
                            className="w-full h-full object-fill rounded-md"
                        />
                        </SwiperSlide>

                        <SwiperSlide>
                        <img
                            src={hero2}
                            alt="Hero 2"
                            className="w-full h-full object-fill  rounded-md"
                        />
                        </SwiperSlide>

                        <SwiperSlide>
                        <img
                            src={hero3}
                            alt="Hero 3"
                            className="w-full h-full object-fill  rounded-md"
                        />
                        </SwiperSlide>
                    </Swiper>
                </div>
            </div>
        </section>

        <section>
            <div className ="flex items-center gap-6 py-8 pb-2 border-b-1 border-gray-300">
                <div className="flex items-center  gap-4 px-10 ">
                    <img className=" bg-gray-300 rounded-full h-10 w-10  border border-gray-200" src="src/assets/image/shipment_track.png" alt="Banner"/>
                <div>
                    <h1 className="text-xl ">Free Shipment</h1>
                    <p className="text-gray-400">Enjoy free shipping on all orders!</p>
                </div>
                </div>
                <div className="flex items-center  gap-4 px-10  ">
                    <img className=" bg-gray-300 rounded-full h-10 w-10  border border-gray-200" src="src/assets/image/earphone_icon.ico" alt="Banner"/>
                <div>
                    <h1 className="text-xl ">Support 24/7</h1>
                    <p className="text-gray-400">Get help anytime, anywhere</p>
                </div>
                </div>
                <div className="flex items-center  gap-4 px-10 ">
                    <img className=" bg-gray-300 rounded-full h-10 w-10  border border-gray-200" src="src/assets/image/shopping_carry.png" alt="Banner"/>
                <div>
                    <h1 className="text-xl ">Shopping </h1>
                    <p className="text-gray-400">Enjoy our wide range of products</p>
                </div>
                </div>
                <div className="flex items-center  gap-4 px-10  ">
                    <img className=" bg-gray-300 rounded-full h-10 w-10  border border-gray-200" src="src/assets/image/Money.png" alt="Banner"/>
                <div>
                    <h1 className="text-xl ">Money Back-Guarantee</h1>
                    <p className="text-gray-400">Not satisfied? Return it for a refund!</p>
                </div>
                </div>
            </div>
        </section>

        <section>
            <div>
                <h3 className="text-4xl text-green-900 text-center font-bold mt-15 mb-8">Top Categories</h3>
            </div>
            <div className="container mx-auto px-12 py-10 flex flex-wrap gap-6 ">
                <div className=" border border-gray-300 p-5 rounded-md ">
                    <img className="h-20 w-30" src="src/assets/image/vegetables.png" alt="Banner"/>
                    <p className=" px-5  font-semibold text-gray-700">Vegetables</p>
                    <p className=" px-2 text-gray-500">123 +products </p>
                </div>
                <div className="border border-gray-300 p-5 rounded-md">
                    <img className="h-20 w-30" src="src/assets/image/perfume1.png" alt="Banner"/>
                    <p className=" px-7  font-semibold text-gray-700">Perfume</p>
                    <p className=" px-1 text-gray-500">123 +products </p>
                </div>
                <div className="border border-gray-300 p-5 rounded-md">
                    <img className="h-20 w-30" src="src/assets/image/catdogfood.png" alt="Banner"/>
                    <p className=" px-11  font-semibold text-gray-700">Food</p>
                    <p className=" px-2 text-gray-500">123 +products </p>
                </div>
                <div className="border border-gray-300 p-5 rounded-md">
                    <img className="h-20 w-30" src="src/assets/image/beauty_items.png" alt="Banner"/>
                    <p className="   px-8 font-semibold text-gray-700">Beauty</p>
                    <p className=" px-2 text-gray-500">123 +products </p>
                </div>
                <div className="border border-gray-300 p-5 rounded-md">
                    <img className="h-20 w-30" src="src/assets/image/Funiture1.png" alt="Banner"/>
                    <p className=" px-6  font-semibold text-gray-700">Furniture</p>
                    <p className=" px-2 text-gray-500">123 +products </p>
                </div>
                 
            </div>
        </section>

        <section>
            <div>
                <h3 className="text-4xl text-green-900 text-center font-bold mt-15 mb-8">
                Feature Products
                </h3>
            </div>

            <div className="container mx-auto px-12 py-10 grid grid-cols-4 gap-6">

                {products.map((item) => (

                <div
                    key={item.id}
                    className="border border-gray-300 rounded-xl p-5 h-[330px]
                            flex flex-col justify-between
                            hover:scale-105 transition duration-300 shadow"
                >

                    <img
                    className="h-38 w-38 mx-auto object-contain"
                    src={item.thumbnail}
                    alt={item.title}
                    />

                    <div>

                    <p className="text-md text-gray-700 h-14 font-bold">
                        {item.title}
                    </p>

                    <p className="text-gray-500">
                        ${item.price}
                    </p>

                     <img className=" w-20" src="src/assets/image/star.png" alt="Banner"/>

                    </div>

                </div>

                ))}

            </div>
            </section>

        <section>
            <div className="flex py-10">
                <div className="flex items-center gap-3 px-10 ">
                    <img className="rounded-xl shadow h-90 w-100" src="src/assets/image/buy_image.png" alt="Banner"/>
                    <div>
                        <img className="rounded-xl shadow h-43 w-60 " src="src/assets/image/delivery_image.png" alt="Banner"/>
                        <img className=" rounded-xl shadow h-43 w-60 pt-8" src="src/assets/image/promotion_image.png" alt="Banner"/>
                    </div>
                </div>
                <div className="px-0">
                    <h3 className="text-4xl text-green-900  font-bold py-5">
                        100% Trusted <br/> Online Shopping Site
                    </h3>


                    <div className="flex">
                        <img className="h-5 w-5"  src="src/assets/image/right_logo.ico" alt="Banner"/>
                        <div>
                            <p>Everything You Need, All in One Place</p>
                            <p className="text-sm text-gray-500">From mobiles to fashion, furniture to perfumes—shop quality products with confidence. <br/> Discover premium  sproducts at unbeatable prices with fast delivery and secure shopping.</p>
                        </div>
                    </div>
                    <div className="flex py-2">
                        <img className="h-5 w-5"  src="src/assets/image/right_logo.ico" alt="Banner"/>
                        <div>
                            <p>Discover. Shop. Enjoy.</p>
                            <p className="text-sm text-gray-500">Explore thousands of quality products with exclusive offers and secure shopping.</p>
                        </div>
                    </div>
                    <div className="pt-2">
                        <Link to="/products">
                        <button className="shadow bg-green-600 hover:bg-green-700 text-white font-bold py-2 px-4 rounded-full">
                            Shop Now  </button></Link>
                    </div>
                </div>
            </div>
        </section>
    </main>

    <Footer/>

    
    </div>
  )
}
