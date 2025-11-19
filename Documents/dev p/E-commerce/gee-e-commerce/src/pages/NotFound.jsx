import React from 'react'
import { Link } from 'react-router-dom'
import Header from '../Components/header';
import Navbar2 from '../Components/navbar2'
import Footer from '../Components/footer'

const NotFound = () => {
  return (
    <div>
      <Header />
      <Navbar2 />
           <div className="border-b border-gray-300"></div>
      <section className="bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
          <nav className="text-sm text-gray-500">
            <Link to="/" className="hover:text-gray-700">Home</Link>
            <span className="mx-2">/</span>
            <span className="text-gray-900">404 Error</span>
          </nav>

          <div className="mt-16 text-center my-10">
            <h1 className="text-5xl md:text-7xl font-bold text-gray-900">404 Not Found</h1>
            <p className="mt-4 text-gray-600">Your visited page not found. You may go home page.</p>
            <div className="mt-8">
              <Link
                to="/"
                className="inline-block px-6 py-3 rounded-md bg-violet-600 hover:bg-violet-700 text-white"
              >
                Back to home page
              </Link>
            </div>
          </div>
        </div>
      </section>
      <Footer />
    </div>
  )
}

export default NotFound;
