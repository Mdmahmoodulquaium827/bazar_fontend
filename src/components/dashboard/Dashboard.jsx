import React from 'react'
import { NavLink, Outlet } from 'react-router-dom'
import Footer from '../Footer'


export default function Dashboard() {

  const linkStyle = ({ isActive }) =>
    `p-3 rounded-lg transition duration-300 ${
      isActive
        ? "bg-gradient-to-r from-green-900 to-green-400 text-white"
        : "text-black hover:bg-green-100"
    }`

  return (
    <div className="w-screen">
    <div className="flex">

      {/* Left Sidebar */}
      <div className="w-64 min-h-screen bg-gradient-to-b from-white to-gray-200 text-black p-5 pt-35 border-r border-gray-300 shadow-md">

        <h1 className="text-2xl font-bold bg-gradient-to-r from-green-900 to-green-300 bg-clip-text text-transparent">
          Dashboard
        </h1>

        <div className="flex flex-col gap-5 pt-5">


          <NavLink
            to="/dashboard/profile"
            className={linkStyle}
          >
            Profile
          </NavLink>

          <NavLink
            to="/dashboard"
            end
            className={linkStyle}
          >
            Overview
          </NavLink>

          <NavLink
            to="/dashboard/orders"
            className={linkStyle}
          >
            Orders
          </NavLink>

          

          <NavLink
            to="/dashboard/settings"
            className={linkStyle}
          >
            Settings
          </NavLink>

        </div>

      </div>

      {/* Right Side */}
      <div className="flex-1 p-10 py-35">

        <h1 className="text-3xl font-bold mb-10 bg-gradient-to-r from-green-900 to-green-200 bg-clip-text text-transparent">
          User Dashboard
        </h1>

        <Outlet />

      </div>
        
    </div>
    <Footer />
    </div>
  )
}