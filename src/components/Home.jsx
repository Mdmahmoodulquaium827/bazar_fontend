
import React, { useState, useEffect } from "react";
import Footer from "../components/Footer";
import { Link } from "react-router-dom";

import { Swiper, SwiperSlide } from "swiper/react";
import { Navigation, Pagination, Autoplay } from "swiper/modules";

import "swiper/css";
import "swiper/css/navigation";
import "swiper/css/pagination";

// Hero images
import hero1 from "../assets/image/Bazar_template.png";
import hero2 from "../assets/image/Bazar_template1.png";
import hero3 from "../assets/image/Bazar_template2.png";

// Category icons
import Fashion from "../assets/image/tshirt+pant.png";
import Groceries from "../assets/image/Meet_fish_icon.ico";
import Perfume from "../assets/image/perfume_icon.ico";
import Furniture from "../assets/image/Furniture_icon.ico";
import Beauty from "../assets/image/beauty_item_icon.ico";
import Food from "../assets/image/catdogfood_icon.ico";

// Services
import shipment from "../assets/image/shipment_track.png";
import Support from "../assets/image/earphone_icon.ico";
import Shopping from "../assets/image/shopping_carry.png";
import Money from "../assets/image/Money.png";

// Category images
import Vegetables from "../assets/image/vegetables.png";
import perfume from "../assets/image/perfume1.png";
import food from "../assets/image/catdogfood.png";
import beauty from "../assets/image/beauty_items.png";
import furniture from "../assets/image/Funiture1.png";

// Other images
import star from "../assets/image/star.png";
import buy from "../assets/image/buy_image.png";
import delivery from "../assets/image/delivery_image.png";
import promotion from "../assets/image/promotion_image.png";
import right from "../assets/image/right_logo.ico";


export default function Home() {

    const [products, setProducts] = useState([]);

    // Fetch products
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
                ].filter(Boolean);

                setProducts(selectedProducts);

            })
            .catch((error) => {
                console.error("Error fetching products:", error);
            });

    }, []);


    // Category data
    const categories = [
        { name: "Fashion", image: Fashion },
        { name: "Groceries", image: Groceries },
        { name: "Perfume", image: Perfume },
        { name: "Furniture", image: Furniture },
        { name: "Beauty", image: Beauty },
        { name: "Food", image: Food }
    ];


    // Services data
    const services = [
        {
            title: "Free Shipment",
            description: "Enjoy free shipping on all orders!",
            image: shipment
        },
        {
            title: "Support 24/7",
            description: "Get help anytime, anywhere",
            image: Support
        },
        {
            title: "Shopping",
            description: "Enjoy our wide range of products",
            image: Shopping
        },
        {
            title: "Money Back-Guarantee",
            description: "Not satisfied? Return it for a refund!",
            image: Money
        }
    ];


    // Top categories
    const topCategories = [
        { name: "Vegetables", image: Vegetables },
        { name: "Perfume", image: perfume },
        { name: "Food", image: food },
        { name: "Beauty", image: beauty },
        { name: "Furniture", image: furniture }
    ];


    return (

        <div className="w-full min-w-0 overflow-x-clip">

            <main className="w-full min-w-0">

                {/* HERO SECTION */}

                <section className="w-full px-3 sm:px-5 lg:px-8 pt-6 pb-4">

                    <div className="max-w-[1400px] mx-auto grid grid-cols-1 lg:grid-cols-[260px_minmax(0,1fr)] gap-4 lg:gap-6">

                        {/* CATEGORY SIDEBAR */}

                        <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-1 gap-2">

                            {categories.map((category, index) => (

                                <div
                                    key={index}
                                    className="min-w-0 h-12 sm:h-14 flex items-center gap-2 sm:gap-3 px-2 sm:px-4 rounded-lg shadow-md border border-gray-100 hover:shadow-lg transition duration-300 cursor-pointer"
                                >

                                    <img
                                        src={category.image}
                                        alt={category.name}
                                        className="w-7 h-7 sm:w-9 sm:h-9 object-contain shrink-0"
                                    />

                                    <p className="text-sm sm:text-base lg:text-xl text-gray-600 truncate">
                                        {category.name}
                                    </p>

                                </div>

                            ))}

                        </div>


                        {/* HERO SLIDER */}

                        <div className="w-full min-w-0 overflow-hidden">

                            <Swiper
                                modules={[
                                    Navigation,
                                    Pagination,
                                    Autoplay
                                ]}
                                navigation
                                pagination={{ clickable: true }}
                                autoplay={{
                                    delay: 5000,
                                    disableOnInteraction: false
                                }}
                                loop={true}
                                className="w-full h-44 sm:h-56 md:h-64 lg:h-72 rounded-lg overflow-hidden"
                            >

                                <SwiperSlide>
                                    <img
                                        src={hero1}
                                        alt="Bazar banner 1"
                                        className="w-full h-full object-cover rounded-lg"
                                    />
                                </SwiperSlide>

                                <SwiperSlide>
                                    <img
                                        src={hero2}
                                        alt="Bazar banner 2"
                                        className="w-full h-full object-cover rounded-lg"
                                    />
                                </SwiperSlide>

                                <SwiperSlide>
                                    <img
                                        src={hero3}
                                        alt="Bazar banner 3"
                                        className="w-full h-full object-cover rounded-lg"
                                    />
                                </SwiperSlide>

                            </Swiper>

                        </div>

                    </div>

                </section>


                {/* SERVICES SECTION */}

                <section className="w-full px-3 sm:px-5 lg:px-8 mt-10 sm:mt-14">

                    <div className="max-w-[1400px] mx-auto grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 pt-5 pb-8 border-b border-gray-300">

                        {services.map((service, index) => (

                            <div
                                key={index}
                                className="flex items-center gap-3 min-w-0 p-2 sm:p-3"
                            >

                                <img
                                    src={service.image}
                                    alt={service.title}
                                    className="w-10 h-10 sm:w-12 sm:h-12 object-contain bg-gray-100 rounded-full shrink-0"
                                />

                                <div className="min-w-0">

                                    <h2 className="text-base sm:text-lg lg:text-xl font-medium">
                                        {service.title}
                                    </h2>

                                    <p className="text-sm sm:text-base text-gray-400">
                                        {service.description}
                                    </p>

                                </div>

                            </div>

                        ))}

                    </div>

                </section>


                {/* TOP CATEGORIES SECTION */}

                <section
                    className="w-full px-3 sm:px-5 lg:px-8"
                    style={{
                        paddingTop: "40px",
                        paddingBottom: "0px"
                    }}
                >

                    <div className="max-w-[1400px] mx-auto">

                        <h2 className="text-2xl sm:text-3xl lg:text-4xl text-green-900 text-center font-bold mb-8">
                            Top Categories
                        </h2>

                        <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-5 gap-3 sm:gap-5">

                            {topCategories.map((category, index) => (

                                <div
                                    key={index}
                                    className="min-w-0 border border-gray-300 p-3 sm:p-4 rounded-lg hover:shadow-lg transition duration-300"
                                >

                                    <div className="flex items-center justify-center h-28 sm:h-32">

                                        <img
                                            className="max-h-24 sm:max-h-28 max-w-full object-contain"
                                            src={category.image}
                                            alt={category.name}
                                        />

                                    </div>

                                    <p className="text-sm sm:text-base font-semibold text-gray-700 mt-2 text-center">
                                        {category.name}
                                    </p>

                                    <p className="text-xs sm:text-sm text-gray-500 text-center">
                                        123 +products
                                    </p>

                                </div>

                            ))}

                        </div>

                    </div>

                </section>


                {/* FEATURED PRODUCTS SECTION */}

                <section
                    className="w-full px-3 sm:px-5 lg:px-8"
                    style={{
                        marginTop: "80px",
                        paddingTop: "20px",
                        paddingBottom: "64px"
                    }}
                >

                    <div className="max-w-[1400px] mx-auto">

                        <h2 className="text-2xl sm:text-3xl lg:text-4xl text-green-900 text-center font-bold mb-8">
                            Feature Products
                        </h2>

                        <div className="grid grid-cols-2 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-3 sm:gap-5">

                            {products.map((item) => (

                                <div
                                    key={item.id}
                                    className="min-w-0 border border-gray-300 rounded-xl p-3 sm:p-5 min-h-[260px] sm:min-h-[310px] flex flex-col justify-between hover:shadow-lg transition duration-300"
                                >

                                    <div className="flex items-center justify-center h-36 sm:h-44">

                                        <img
                                            className="max-h-32 sm:max-h-40 max-w-full object-contain"
                                            src={item.thumbnail}
                                            alt={item.title}
                                        />

                                    </div>

                                    <div className="min-w-0">

                                        <p className="text-sm sm:text-base text-gray-700 min-h-12 font-bold">
                                            {item.title}
                                        </p>

                                        <p className="text-sm sm:text-base text-gray-500">
                                            ${item.price}
                                        </p>

                                        <img
                                            className="w-16 sm:w-20 mt-2"
                                            src={star}
                                            alt="Product rating"
                                        />

                                    </div>

                                </div>

                            ))}

                        </div>

                    </div>

                </section>


                {/* TRUSTED SHOPPING SECTION */}

                <section className="w-full px-3 sm:px-5 lg:px-8 pt-8 pb-10">

                    <div className="max-w-[1400px] mx-auto grid grid-cols-1 lg:grid-cols-2 gap-8 lg:gap-12 items-center">

                        {/* LEFT IMAGES */}

                        <div className="grid grid-cols-[1.2fr_1fr] gap-3 sm:gap-4">

                            <img
                                className="w-full h-64 sm:h-80 object-cover rounded-xl shadow"
                                src={buy}
                                alt="Online shopping"
                            />

                            <div className="flex flex-col gap-3 sm:gap-4">

                                <img
                                    className="w-full h-[122px] sm:h-[152px] object-cover rounded-xl shadow"
                                    src={delivery}
                                    alt="Delivery service"
                                />

                                <img
                                    className="w-full h-[122px] sm:h-[152px] object-cover rounded-xl shadow"
                                    src={promotion}
                                    alt="Shopping promotion"
                                />

                            </div>

                        </div>


                        {/* RIGHT CONTENT */}

                        <div className="min-w-0">

                            <h2 className="text-2xl sm:text-3xl lg:text-4xl text-green-900 font-bold mb-5">
                                100% Trusted Online Shopping Site
                            </h2>

                            <div className="flex items-start gap-2 mb-4">

                                <img
                                    className="h-5 w-5 mt-1 shrink-0"
                                    src={right}
                                    alt=""
                                />

                                <div>

                                    <p className="font-semibold text-gray-800">
                                        Everything You Need, All in One Place
                                    </p>

                                    <p className="text-sm sm:text-base text-gray-500 mt-1">
                                        From mobiles to fashion, furniture to perfumes—shop quality products with confidence. Discover premium products at unbeatable prices with fast delivery and secure shopping.
                                    </p>

                                </div>

                            </div>


                            <div className="flex items-start gap-2 mb-4">

                                <img
                                    className="h-5 w-5 mt-1 shrink-0"
                                    src={right}
                                    alt=""
                                />

                                <div>

                                    <p className="font-semibold text-gray-800">
                                        Discover. Shop. Enjoy.
                                    </p>

                                    <p className="text-sm sm:text-base text-gray-500 mt-1">
                                        Explore thousands of quality products with exclusive offers and secure shopping.
                                    </p>

                                </div>

                            </div>


                            <div className="pt-2">

                                <Link
                                    to="/products"
                                    className="inline-block shadow bg-green-600 hover:bg-green-700 text-white font-bold py-2 px-6 rounded-full transition duration-300"
                                >
                                    Shop Now
                                </Link>

                            </div>

                        </div>

                    </div>

                </section>

            </main>


            {/* FOOTER */}

            <div className="w-full mt-8 sm:mt-12">
                <Footer />
            </div>

        </div>

    );

}
