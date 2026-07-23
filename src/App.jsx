import './App.css'
import { BrowserRouter, Routes, Route } from 'react-router-dom'

import Navbar from './components/Navbar'
import Home from './components/Home'
import Products from './components/Products'
import About from './components/About'
import Contact from './components/Contact'

import Dashboard from './components/dashboard/Dashboard'
import Overview from './components/dashboard/Overview'
import MyOrders from './components/dashboard/MyOrders'
import Profile from './components/dashboard/Profile'
import Settings from './components/dashboard/Settings'

import Cards from './components/cards/Cards'

import Login from './components/auth/Login'
import Checkout from './components/checkout/Checkout'

function App() {

  return (
    <BrowserRouter>

      <Navbar
        name="Home"
        name1="Products"
        name3="Contact"
        name4="About"
      />

      <div className="container">

        <Routes>

          <Route path="/" element={<Home />} />

          <Route
            path="/products"
            element={<Products />}
          />

          <Route path="/about" element={<About />} />

          <Route path="/contact" element={<Contact />} />


          {/* Dashboard Routes */}

          <Route path="/dashboard" element={<Dashboard />}>

            <Route index element={<Overview />} />

            <Route path="orders" element={<MyOrders />} />

            <Route path="profile" element={<Profile />} />

            <Route path="settings" element={<Settings />} />

          </Route>

          <Route path="/login" element={<Login />} />

          <Route path="/checkout" element={<Checkout />} />

          {/* Cart Route */}

          <Route
            path="/cards"
            element={<Cards />}
          />

        </Routes>

      </div>

    </BrowserRouter>
  )
}

export default App