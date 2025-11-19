import React from 'react'
import Header from '../Components/header';
import Navbar5 from '../Components/navbar5'
import Footer from '../Components/footer';
import { carts2 } from '../Components/data2';
import { FiTrash2, FiShoppingCart, FiEye } from 'react-icons/fi';
import { AiFillStar } from 'react-icons/ai';

const WishList = () => {
  const items = carts2.carts;
  const wishlist = items.slice(0, 4);
  const suggestions = items.slice(4, 8);
  const fmt = (n) => `$${Number(n).toLocaleString()}`;
  const StarRow = ({ count = 5, rating = 5, reviews = 65 }) => (
    <div className="flex items-center gap-1 text-yellow-400">
      {Array.from({ length: count }).map((_, i) => (
        <AiFillStar key={i} className="h-4 w-4" />
      ))}
      <span className="ml-2 text-gray-400 text-sm">({reviews})</span>
    </div>
  );

  return (
    <div>
      <Header />
      <Navbar5 />
              <div className="border-b border-gray-300"></div>
              
      <section className="bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-10">
          <div className="flex items-center justify-between">
            <h2 className="text-xl md:text-2xl font-semibold">Wishlist ({wishlist.length})</h2>
            <button className="px-4 py-2 border border-gray-300 rounded-md hover:bg-gray-50">Move All To Bag</button>
          </div>

          <div className="mt-6 grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-6">
            {wishlist.map((p) => (
              <div key={p.id} className="bg-white rounded-md border border-gray-200 shadow-sm overflow-hidden">
                <div className="relative bg-gray-100 h-40 sm:h-44 md:h-48 flex items-center justify-center">
                  <span className="absolute left-2 top-2 text-xs px-2 py-1 rounded-md bg-[#8644DB] text-white">-{Math.round(p.discountPercentage)}%</span>
                  <button className="absolute right-2 top-2 p-2 bg-white rounded-full border border-gray-200 text-gray-900 hover:bg-gray-50">
                    <FiTrash2 className="h-4 w-4" />
                  </button>
                  <img src={p.thumbnail} alt={p.title} className="max-h-full object-contain" />
                </div>
                <div className="bg-black text-white px-4 py-2 flex items-center justify-center gap-2">
                  <FiShoppingCart className="h-4 w-4" />
                  <span>Add To Cart</span>
                </div>
                <div className="px-4 py-3">
                  <h3 className="text-sm md:text-base font-medium text-gray-900">{p.title}</h3>
                  <div className="mt-2 flex items-center gap-3">
                    <span className="text-[#8644DB] font-semibold">{fmt(p.price)}</span>
                    <span className="text-gray-400 line-through">{fmt((p.price * (1 + p.discountPercentage / 100)).toFixed(2))}</span>
                  </div>
                </div>
              </div>
            ))}
          </div>

          <div className="mt-12 flex items-center justify-between">
            <div className="flex items-center gap-3">
              <span className="h-6 w-2 rounded-sm bg-[#8644DB]"></span>
              <h2 className="text-xl md:text-2xl font-semibold">Just For You</h2>
            </div>
            <button className="px-4 py-2 border border-gray-300 rounded-md hover:bg-gray-50">See All</button>
          </div>

          <div className="mt-6 grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-6">
            {suggestions.map((p) => (
              <div key={p.id} className="bg-white rounded-md border border-gray-200 shadow-sm overflow-hidden">
                <div className="relative bg-gray-100 h-40 sm:h-44 md:h-48 flex items-center justify-center">
                  {Math.round(p.discountPercentage) >= 15 ? (
                    <span className="absolute left-2 top-2 text-xs px-2 py-1 rounded-md bg-[#8644DB] text-white">-{Math.round(p.discountPercentage)}%</span>
                  ) : (
                    <span className="absolute left-2 top-2 text-xs px-2 py-1 rounded-md bg-green-500 text-white">NEW</span>
                  )}
                  <button className="absolute right-2 top-2 p-2 bg-white rounded-full border border-gray-200 text-gray-900 hover:bg-gray-50">
                    <FiEye className="h-4 w-4" />
                  </button>
                  <img src={p.thumbnail} alt={p.title} className="max-h-full object-contain" />
                </div>
                <div className="bg-black text-white px-4 py-2 flex items-center justify-center gap-2">
                  <FiShoppingCart className="h-4 w-4" />
                  <span>Add To Cart</span>
                </div>
                <div className="px-4 py-3">
                  <h3 className="text-sm md:text-base font-medium text-gray-900">{p.title}</h3>
                  <div className="mt-2 flex items-center gap-3">
                    <span className="text-[#8644DB] font-semibold">{fmt(p.price)}</span>
                    <span className="text-gray-400 line-through">{fmt((p.price * (1 + p.discountPercentage / 100)).toFixed(2))}</span>
                  </div>
                  <div className="mt-2">
                    <StarRow reviews={65} />
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      <Footer />
    </div>
  )
}

export default WishList;
