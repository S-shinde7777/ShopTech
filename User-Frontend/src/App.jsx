import React from 'react'
import { BrowserRouter, Route, Routes, useLocation } from 'react-router-dom'

import Navbar from './component/Navbar'
import Footer from './component/Footer'
import Home from './pages/Home'
import Register from './component/Register'
import Login from './component/Login'
import Categories from './pages/Categories'
import FeaturedProducts from './pages/FeaturedProducts'
import ProductDetails from './pages/ProductDetails'
import Shop from './pages/Shop'
import Cart from './pages/Cart'
import Wishlist from './pages/Wishlist'
import Offers from './pages/Offers'
import Contact from './pages/Contact'

const AppContent = () => {
  const location = useLocation()
  const hideLayout = ['/login', '/register', '/Login', '/Register'].includes(
    location.pathname
  )

  return (
    <div className="app-shell">
      {!hideLayout && <Navbar />}

      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/Register" element={<Register />} />
        <Route path="/register" element={<Register />} />
        <Route path="/login" element={<Login />} />
        <Route path="/Login" element={<Login />} />
        <Route path="/Categories" element={<Categories />} />
        <Route path="/FeaturedProducts" element={<FeaturedProducts />} />
        <Route path="/ProductDetails" element={<ProductDetails />} />
        <Route path="/shop" element={<Shop />} />
        <Route path="/cart" element={<Cart />} />
        <Route path="/wishlist" element={<Wishlist />} />
        <Route path="/offers" element={<Offers />} />
        <Route path="/contact" element={<Contact />} />
      </Routes>

      {!hideLayout && <Footer />}
    </div>
  )
}

const App = () => {
  return (
    <BrowserRouter>
      <AppContent />
    </BrowserRouter>
  )
}

export default App
