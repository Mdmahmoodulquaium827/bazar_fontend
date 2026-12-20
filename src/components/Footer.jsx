
import React from "react";
import { Link } from "react-router-dom";

import logo from "../assets/image/logo.ico";
import Payment_method from "../assets/image/Payment_method.png";

export default function Footer() {

    const policies = [
        "Privacy Policy",
        "Terms & Conditions",
        "Return Policy",
        "Refund Policy",
        "About Us"
    ];

    const resources = [
        "All Products",
        "Shop Now",
        "Contact Us",
        "Track Order",
        "Shopping Cart"
    ];

    const policyLinks = [
        "/about",
        "/about",
        "/about",
        "/about",
        "/about"
    ];

    const resourceLinks = [
        "/products",
        "/products",
        "/contact",
        "/dashboard",
        "/cards"
    ];

    const linkClass =
        "text-sm text-gray-600 hover:text-green-700 hover:translate-x-1 inline-block transition-all duration-200";

    return (

        <div className="w-full max-w-none m-0 p-0">

            <footer
    className="relative left-1/2 w-screen -translate-x-1/2 bg-gray-200 text-gray-800 border-t-1 border-green-700"
    style={{
        marginTop: "120px",
        width: "100vw",
        boxSizing: "border-box"
    }}
>

                {/* MAIN FOOTER CONTENT */}

                <div
                    className="w-full "
                    style={{
                        padding: "48px 40px",
                        boxSizing: "border-box"
                    }}
                >

                    <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-[1.35fr_0.85fr_0.9fr_1.5fr] gap-10 lg:gap-12">

                        {/* BRAND SECTION */}

                        <div
                            className="min-w-0"
                            style={{
                                paddingLeft: "30px",
                                paddingRight: "15px",
                                paddingTop: "12px"
                            }}
                        >

                            <Link to="/" className="inline-block">

                                <div className="w-24 h-24 rounded-full bg-white p-2 shadow-md flex items-center justify-center">

                                    <img
                                        src={logo}
                                        alt="BAZAR Logo"
                                        className="w-full h-full rounded-full object-contain"
                                    />

                                </div>

                            </Link>

                            <h2 className="text-xl font-bold mt-5 text-gray-800">

                                BAZAR

                                <span className="text-gray-800">
                                    {" "}Shop More, Save More
                                </span>

                            </h2>

                            <p className="text-sm text-gray-600 leading-7 mt-3 max-w-xs">

                                Customer satisfaction is our main priority.
                                Shop quality products at affordable prices
                                and enjoy a better shopping experience.

                            </p>

                            <div className="mt-5">

                                <p className="text-xs text-gray-500 mb-1">
                                    Customer Support
                                </p>

                                <p className="text-lg font-bold tracking-wide text-green-800">
                                    018XXXXXXXX
                                </p>

                            </div>

                        </div>


                        {/* OUR POLICIES */}

                        <div className="min-w-0">

                            <h3 className="text-lg font-bold text-green-800 mb-3">
                                Our Policies
                            </h3>

                            <div className="w-10 h-1 bg-green-600 rounded-full mb-5"></div>

                            <ul className="space-y-3">

                                {policies.map((item, index) => (

                                    <li key={item}>

                                        <Link
                                            to={policyLinks[index]}
                                            className={linkClass}
                                        >
                                            {item}
                                        </Link>

                                    </li>

                                ))}

                            </ul>

                        </div>


                        {/* RESOURCES */}

                        <div className="min-w-0">

                            <h3 className="text-lg font-bold text-green-800 mb-3">
                                Resources
                            </h3>

                            <div className="w-10 h-1 bg-green-600 rounded-full mb-5"></div>

                            <ul className="space-y-3">

                                {resources.map((item, index) => (

                                    <li key={item}>

                                        <Link
                                            to={resourceLinks[index]}
                                            className={linkClass}
                                        >
                                            {item}
                                        </Link>

                                    </li>

                                ))}

                            </ul>

                        </div>


                        {/* KEEP UP TO DATE */}

                        <div className="min-w-0">

                            <h3 className="text-lg font-bold text-green-800 mb-3">
                                Keep Up to Date
                            </h3>

                            <div className="w-10 h-1 bg-green-600 rounded-full mb-5"></div>

                            <p className="text-sm text-gray-600 leading-7 mb-5">

                                Stay connected with BAZAR and discover
                                our latest products, offers and shopping updates.

                            </p>

                            <Link
                                to="/contact"
                                className="inline-flex items-center gap-3 bg-green-700 hover:bg-green-800 text-white text-sm font-semibold px-5 py-3 rounded-md transition duration-300 shadow-sm"
                            >

                                Contact Our Team

                                <span className="text-lg">
                                    →
                                </span>

                            </Link>


                            {/* MOBILE APP */}

                            <div className="mt-7">

                                <p className="text-sm font-semibold text-gray-700 mb-3">
                                    Download Mobile App
                                </p>

                                <img
                                    src={Payment_method}
                                    alt="Download on App Store and Google Play"
                                    className="w-full max-w-[280px] h-auto object-contain object-left mix-blend-multiply"
                                />

                            </div>

                        </div>

                    </div>

                </div>


                {/* COPYRIGHT */}

                <div className="border-t border-gray-300 bg-gray-300/60">

                    <div className="w-full px-7 sm:px-10 lg:px-14 py-5">

                        <p className="text-center text-xs sm:text-sm text-gray-600">

                            © {new Date().getFullYear()}

                            <span className="text-green-800 font-bold">
                                {" "}BAZAR
                            </span>

                            . All Rights Reserved.

                        </p>

                    </div>

                </div>

            </footer>

        </div>

    );

}
