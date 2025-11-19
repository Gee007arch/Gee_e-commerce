import React from 'react'
import { Routes, Route, BrowserRouter } from "react-router-dom";
import HomePage from './pages/HomePage';
import SignUp from './pages/SignUp';
import LoginPage from './pages/LoginPage';
import AboutPage from './pages/AboutPage';
import ContactPage from './pages/ContactPage';
import NotFound from './pages/NotFound';
import WishList from './pages/WishList';
import Cart from './pages/Cart';
import Checkout from './pages/Checkout';

function App() {  return (
    <>
    
         {/* Page Routing */}
      <Routes>
        <Route path="/" element={<HomePage />} />
        <Route path="/signup" element={<SignUp />} />
        <Route path="/login" element={<LoginPage />} />
        <Route path="/about" element={<AboutPage />} />
        <Route path="/contact" element={<ContactPage />} />
        <Route path="/wishlist" element={<WishList />} />
        <Route path="/cart" element={<Cart />} />
        <Route path="/*" element={<NotFound />} />    
        <Route path="/checkout" element={<Checkout />} />    
      </Routes>
    </>
  )
}

export default App
