import React from 'react'
import logo from "../assets/image/logo.ico";
import Payment_method from "../assets/image/Payment_method.png";


export default function Footer() {
  return (
    <div>
      <footer >
        <div className=" flex items-center gap-15  px-25 backdrop:blur-sm bg-gray-200">
            <div>
                <img className="w-30 h-30 my-2 mx-5 rounded-full" src={logo} alt="logo"/>
                <p className="text-sm text-gray-500">Customer satisfaction is our main priority.<br/>
                    We strive to exceed expectations every time.</p>
                <p className="py-1">Contact Us <span className="text-xl">018XXXXXXXX</span></p>
            </div>
            <div>
                <p className="text-xl mb-4">My Account</p>
                <div className="text-sm text-gray-500">
                    <p >My Account</p>
                    <p >Services</p>
                    <p >Privacy Policy</p>
                    <p >Blogs</p>
                </div>
            </div>
              <div>
                <p className="text-xl mb-4">Helps</p>
                <div className="text-sm text-gray-500">
                    <p >Contact </p>
                    <p >Foqs</p>
                    <p >Terms & condition</p>
                    
                </div>
            </div>
              <div>
                <p className="text-xl mb-4">Proxy</p>
                <div className="text-sm text-gray-500">
                    <p >About</p>
                    <p >Shop</p>
                    <p >Products</p>
                    <p >Track order</p>
                </div>
            </div>
            <div>
                <img className="w-90 h-70 my-2 mx-5 rounded-full" src={Payment_method} alt="logo"/>
            </div>
        </div>
    </footer>

    </div>
  )
}
