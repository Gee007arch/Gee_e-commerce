import { useState } from 'react';
import { Link } from 'react-router-dom';
import { BiSearch } from "react-icons/bi";
import { FaRegHeart } from "react-icons/fa6";
import { ShoppingCart } from "react-feather";


function Navbar5() {
  const [isMenuOpen, setIsMenuOpen] = useState(false);

  return (
    <nav className="bg-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex justify-between items-center h-20">
          {/* Logo */}
          <div className="flex-shrink-0">
            <h1 className="text-3xl font-bold text-gray-900">Exclusive</h1>
          </div>

          {/* Navigation Links */}
          <div className="hidden md:block">
            <div className="ml-10 flex items-baseline space-x-12">
              <Link to="/" className="text-gray-500 hover:text-gray-900 px-3 py-2 text-base font-medium">Home</Link>
              <Link to="/contact" className="text-gray-500 hover:text-gray-900 px-3 py-2 text-base font-medium">Contact</Link>
              <Link to="/about" className="text-gray-500 hover:text-gray-900 px-3 py-2 text-base font-medium">About</Link>
              <Link to="/signup" className="text-gray-500 hover:text-gray-900 px-3 py-2 text-base font-medium">Sign Up</Link>
            </div>
          </div>

          {/* Search Bar and Icons */}
          <div className="hidden md:flex items-center space-x-6">
            <div className="relative w-full max-w-md ">             
              <input
                type="text"
                placeholder="What are you looking for? "
                className='w-full pl-4 pr-20 py-2 text-sm text-gray-700 bg-gray-100 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500'
              />
              <BiSearch className=' text-black absolute right-3 top-1/2 -translate-y-1/2  w-5 h-5 pointer-events-none'/>
            </div>
           <Link to="/wishlist" className="text-gray-700 hover:text-gray-900">
              <FaRegHeart className="h-6 w-6"/>
            </Link>
            <Link to='/cart' className="text-gray-700 hover:text-gray-900 relative">
              <ShoppingCart className="h-6 w-6" />
            </Link >
          </div>

          {/* Mobile menu button */}
          <div className="md:hidden">
            <button
              onClick={() => setIsMenuOpen(!isMenuOpen)}
              className="text-gray-700 hover:text-gray-900 focus:outline-none focus:text-gray-900"
            >
              <svg className="h-6 w-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                {isMenuOpen ? (
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
                ) : (
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 6h16M4 12h16M4 18h16" />
                )}
              </svg>
            </button>
          </div>
        </div>
      </div>

      {/* Mobile menu */}
      {isMenuOpen && (
        <div className="md:hidden">
          <div className="px-2 pt-2 pb-3 space-y-1 sm:px-3 bg-white border-t">
              <Link to="/" className="text-gray-500 hover:text-gray-900 px-3 py-2 text-base font-medium">Home</Link>
              <Link to="/contact" className="text-gray-500 hover:text-gray-900 px-3 py-2 text-base font-medium block">Contact</Link>
              <Link to="/about" className="text-gray-500 hover:text-gray-900 px-3 py-2 text-base font-medium block">About</Link>
              <Link to="/signup" className="text-gray-500 hover:text-gray-900 px-3 py-2 text-base font-medium block">Sign Up</Link>
            <div className="relative w-full max-w-sm ">
              <BiSearch className='absolute left-3 top-1/2 -translate-y-1/2 text-black w-5 h-5'/>
              <input
                type="text"
                placeholder="What are you looking for?"
                className='w-full pl-10 pr-4 py-2  text-sm text-gray-700 bg-gray-100 border border-gray-200 rounded-md focus:outline-none focus:ring-blue-500'
                // className="w-full px-3 py-2 text-sm text-gray-700 bg-gray-100 border border-gray-200 rounded-md focus:outline-none focus:border-gray-400 "
              />              
            </div>
            <div className="flex space-x-4 px-3 py-2">
           <Link to="/wishlist" className="text-gray-700 hover:text-gray-900">
              <FaRegHeart className="h-6 w-6"/>
            </Link>
            <Link to='/cart' className="text-gray-700 hover:text-gray-900 relative">
              <ShoppingCart className="h-6 w-6" />
            </Link >
            </div>
          </div>
        </div>
      )}
    </nav>
  );
}

export default Navbar5;
