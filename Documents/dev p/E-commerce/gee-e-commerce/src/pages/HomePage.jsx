import React from 'react'
import Navbar from '../Components/navbar';
import Header from '../Components/header';
import Home from '../Components/home';
import FlashSales from '../Components/flash_sales';
import Categories from '../Components/categories';
import BestSeller from '../Components/bestseller';
import Enhance from '../Components/enhance';
import Products from '../Components/products';
import Featured from '../Components/featured';
import Footer from '../Components/footer';

const HomePage = () => {
  return (
        <>
      <Header />
     <Navbar />
     <div className="border-b border-gray-300"></div>
     <Home />
     <FlashSales />
     <Categories />
     <BestSeller />
     <Enhance />
     <Products />
     <Featured />   
     <Footer />
    </>
  )
}

export default HomePage;