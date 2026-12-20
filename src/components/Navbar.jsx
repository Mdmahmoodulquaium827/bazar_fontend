
import React, { useContext, useEffect, useState } from "react";
import { Link, NavLink, useNavigate } from "react-router-dom";
import { CartContext } from "./context/CartContext";
import { auth } from "./firebase";
import { onAuthStateChanged, signOut } from "firebase/auth";

import dashboardIcon from "../assets/image/dashboardicon.ico";
import location from "../assets/image/locationicon.ico";
import logo from "../assets/image/logo.ico";
import icon4 from "../assets/image/icon4.ico";

export default function Navbar(props) {
    const [user, setUser] = useState(null);
    const [menuOpen, setMenuOpen] = useState(false);

    const navigate = useNavigate();
    const { cart, setCart } = useContext(CartContext);

    useEffect(() => {
        const unsubscribe = onAuthStateChanged(auth, (currentUser) => {
            setUser(currentUser);
        });

        return () => unsubscribe();
    }, []);

    const handleLogout = async () => {
        try {
            setCart([]);
            await signOut(auth);
            setMenuOpen(false);
            navigate("/");
        } catch (error) {
            console.log(error);
        }
    };

    const closeMenu = () => {
        setMenuOpen(false);
    };

    const linkStyle = ({ isActive }) =>
        `block transition-colors duration-200 ${
            isActive
                ? "text-green-700 font-bold"
                : "text-gray-800 hover:text-green-600"
        }`;

    return (
        <header className="sticky top-0 left-0 w-full z-50 shadow-md">

            {/* TOP LOCATION BAR */}

            <div className="bg-gray-200 border-b border-gray-300">
                <div className="flex items-center justify-between gap-2 px-3 sm:px-5 py-1">

                    <div className="flex items-center min-w-0 flex-1">
                        <img
                            src={location}
                            alt="Location"
                            className="w-5 h-5 sm:w-7 sm:h-7 mr-2 shrink-0"
                        />

                        <p className="text-xs sm:text-sm md:text-base truncate">
                            Gnadariya Dhaka-1204
                        </p>
                    </div>

                    <div className="flex items-center gap-2 sm:gap-3 text-xs sm:text-sm shrink-0">
                        <button
                            type="button"
                            className="hover:text-green-700"
                        >
                            ENG
                        </button>

                        <button
                            type="button"
                            className="border-l border-gray-300 pl-2 sm:pl-3 hover:text-green-700"
                        >
                            BNG
                        </button>
                    </div>

                </div>
            </div>


            {/* MAIN NAVBAR */}

            <div className="bg-white border-b border-gray-200">

                <div className="flex items-center justify-between gap-2 px-3 sm:px-5 lg:px-6 py-2">

                    {/* LOGO */}

                    <Link
                        to="/"
                        onClick={closeMenu}
                        className="shrink-0"
                    >
                        <img
                            src={logo}
                            alt="Bazar Logo"
                            className="w-11 h-11 sm:w-14 sm:h-14 object-contain"
                        />
                    </Link>


                    {/* DESKTOP NAVIGATION */}

                    <nav className="hidden lg:flex items-center">

                        <ul className="flex items-center gap-6 xl:gap-10 text-base xl:text-lg font-semibold">

                            <li>
                                <NavLink to="/" className={linkStyle}>
                                    {props.name || "Home"}
                                </NavLink>
                            </li>

                            <li>
                                <NavLink to="/products" className={linkStyle}>
                                    {props.name1 || "Products"}
                                </NavLink>
                            </li>

                            <li>
                                <NavLink to="/contact" className={linkStyle}>
                                    {props.name3 || "Contact"}
                                </NavLink>
                            </li>

                            <li>
                                <NavLink to="/about" className={linkStyle}>
                                    {props.name4 || "About"}
                                </NavLink>
                            </li>

                        </ul>

                    </nav>


                    {/* RIGHT SIDE ACTIONS */}

                    <div className="flex items-center gap-2 sm:gap-4 shrink-0">

                        {/* CART */}

                        <Link
                            to="/cards"
                            onClick={closeMenu}
                            className="relative flex items-center justify-center w-9 h-9 rounded-full hover:bg-gray-100"
                            aria-label="Shopping cart"
                        >
                            <img
                                src={icon4}
                                alt="Cart"
                                className="w-7 h-7 object-contain"
                            />

                            {cart.length > 0 && (
                                <span className="absolute -top-1 -right-1 bg-red-500 text-white text-xs font-bold rounded-full w-5 h-5 flex items-center justify-center">
                                    {cart.length}
                                </span>
                            )}
                        </Link>


                        {/* DESKTOP AUTHENTICATION */}

                        <div className="hidden lg:flex items-center gap-3">

                            {user ? (
                                <>
                                    <Link
                                        to="/dashboard"
                                        aria-label="Dashboard"
                                    >
                                        <img
                                            src={dashboardIcon}
                                            alt="Dashboard"
                                            className="w-7 h-7 object-contain hover:opacity-70"
                                        />
                                    </Link>

                                    <button
                                        type="button"
                                        onClick={handleLogout}
                                        className="text-green-700 hover:text-green-900 font-medium whitespace-nowrap"
                                    >
                                        Logout
                                    </button>
                                </>
                            ) : (
                                <Link
                                    to="/login?redirect=/dashboard/profile"
                                    className="text-green-700 hover:text-green-900 font-medium whitespace-nowrap text-sm xl:text-base"
                                >
                                    Login / Signup
                                </Link>
                            )}

                        </div>


                        {/* MOBILE MENU BUTTON */}

                        <button
                            type="button"
                            onClick={() => setMenuOpen(!menuOpen)}
                            className="lg:hidden appearance-none border-0 shadow-none bg-transparent w-10 h-10 flex items-center justify-center rounded-md text-gray-800 hover:bg-gray-100 focus:outline-none"
                            aria-label={menuOpen ? "Close menu" : "Open menu"}
                            aria-expanded={menuOpen}
                        >
                            <span className="text-3xl font-semibold leading-none">
                                {menuOpen ? "×" : "☰"}
                            </span>
                        </button>

                    </div>

                </div>


                {/* MOBILE NAVIGATION MENU */}

                {menuOpen && (
                    <nav className="lg:hidden w-full bg-white border-t border-gray-200 shadow-lg">

                        <ul className="flex flex-col px-5 py-4 gap-4 text-base font-semibold">

                            <li>
                                <NavLink
                                    to="/"
                                    onClick={closeMenu}
                                    className={linkStyle}
                                >
                                    {props.name || "Home"}
                                </NavLink>
                            </li>

                            <li>
                                <NavLink
                                    to="/products"
                                    onClick={closeMenu}
                                    className={linkStyle}
                                >
                                    {props.name1 || "Products"}
                                </NavLink>
                            </li>

                            <li>
                                <NavLink
                                    to="/contact"
                                    onClick={closeMenu}
                                    className={linkStyle}
                                >
                                    {props.name3 || "Contact"}
                                </NavLink>
                            </li>

                            <li>
                                <NavLink
                                    to="/about"
                                    onClick={closeMenu}
                                    className={linkStyle}
                                >
                                    {props.name4 || "About"}
                                </NavLink>
                            </li>


                            {/* MOBILE AUTHENTICATION */}

                            <li className="border-t border-gray-200 pt-4">

                                {user ? (
                                    <div className="flex flex-col gap-4">

                                        <Link
                                            to="/dashboard"
                                            onClick={closeMenu}
                                            className="flex items-center gap-2 text-gray-800 hover:text-green-700"
                                        >
                                            <img
                                                src={dashboardIcon}
                                                alt=""
                                                className="w-6 h-6 object-contain"
                                            />
                                            Dashboard
                                        </Link>

                                        <button
                                            type="button"
                                            onClick={handleLogout}
                                            className="text-left text-green-700 hover:text-green-900"
                                        >
                                            Logout
                                        </button>

                                    </div>
                                ) : (
                                    <Link
                                        to="/login?redirect=/dashboard/profile"
                                        onClick={closeMenu}
                                        className="text-green-700 hover:text-green-900"
                                    >
                                        Login / Signup
                                    </Link>
                                )}

                            </li>

                        </ul>

                    </nav>
                )}

            </div>

        </header>
    );
}
