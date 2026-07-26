
import { Link, useNavigate } from "react-router-dom";
import React, { useContext, useEffect, useState } from "react";
import { CartContext } from "./context/CartContext";
import { auth } from "./firebase";
import { onAuthStateChanged, signOut } from "firebase/auth";
import dashboardIcon from "../assets/image/dashboardicon.ico";
import { NavLink } from "react-router-dom";

import location from "../assets/image/locationicon.ico";
import logo from "../assets/image/logo.ico";
import icon4 from "../assets/image/icon4.ico";


export default function Navbar(props) {
    const [user, setUser] = useState(null);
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

        // Clear all cart products
        setCart([]);

        // Logout Firebase user
        await signOut(auth);

        // Go to home
        navigate("/");

    } catch (error) {
        console.log(error);
    }
    };

    const linkStyle = ({ isActive }) =>
    isActive
        ? "text-green-700 font-semibold"
        : "text-black hover:text-green-500";

  return (
    <div>
      <header className="fixed top-0 left-0 w-full z-50 shadow-md">
        <div className="bg-gray-200">
            <div className="flex items-center justify-between border-b-1 border-gray-300">
                <div className="flex items-center">
                    <img className="w-7 h-7 my-2 mx-5 rounded-full" src={location} alt="Location" />
                    <p>Gnadariya Dhaka-1204</p>
                </div>
                <div className="flex items-center gap-3 mr-8">
                    <p>ENG</p>
                    <p className="border-l pl-3 border-gray-300">BNG</p>
                </div>
            </div>
        </div>
        <div className="bg-white">
            <div className="flex items-center justify-between border-b-1 border-gray-300">
                <img className="w-15 h-15 my-2 mx-5 rounded-full" src={logo} alt="Logo" />
                <div className="flex items-center gap-3 mr-6">
                    <ul className="flex items-center gap-8 text-lg font-semibold">
                        <li>
                            <NavLink to="/" className={linkStyle}>
                                {props.name}
                            </NavLink>
                        </li>

                        <li>
                            <NavLink to="/products" className={linkStyle}>
                                {props.name1}
                            </NavLink>
                        </li>

                        <li>
                            <NavLink to="/contact" className={linkStyle}>
                                {props.name3}
                            </NavLink>
                        </li>

                        <li>
                            <NavLink to="/about" className={linkStyle}>
                                {props.name4}
                            </NavLink>
                        </li>
                    </ul>
                </div>
                <div className="flex items-center gap-3 mr-8">
                    <Link to="/cards" className="relative">

                    <button className="rounded-full cursor-pointer hover:bg-gray-200">
                        <img
                        className="w-7 h-7 my-2 mx-2 rounded-full"
                        src={icon4}
                        alt="Cart"
                        />
                    </button>

                    {cart.length > 0 && (
                        <span
                        className="absolute top-0 right-0 bg-red-500 text-white
                                    text-xs font-bold rounded-full w-5 h-5
                                    flex items-center justify-center"
                        >
                        {cart.length}
                        </span>
                    )}

                    </Link>
                    
                    {user ? (
                    <>
                        <Link to="/dashboard">
                        <button className="rounded-full cursor-pointer hover:bg-gray-200">
                            <img
                                className="w-7 h-7 my-2 mx-2 rounded-full"
                                src={dashboardIcon}
                                alt="Dashboard"
                                />
                        </button>
                        </Link>

                        <button
                        onClick={handleLogout}
                        className="text-green-700 hover:bg-gray-50 bg-white rounded-full"
                        >
                        Logout
                        </button>
                    </>
                    ) : (
                    <Link to="/login?redirect=/dashboard/profile">
                        <button className="text-green-700 hover:bg-gray-50 bg-white rounded-full">
                        Login / Signup
                        </button>
                    </Link>
                    )}
                </div>
            </div>
        </div>
    </header>
    </div>
  )
}
