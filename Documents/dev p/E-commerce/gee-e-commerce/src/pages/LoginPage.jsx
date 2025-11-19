import React from 'react'
import Header from '../Components/header'
import Navbar2 from '../Components/navbar2'
import Footer from '../Components/footer'

function LoginPage() {
  return (
    <>
     <Header />
     <Navbar2 />
          <div className="border-b border-gray-300"></div>

      <section className="bg-white">
      <div className="mx-auto max-lg:px-4 py-12">
        <div className="flex flex-col lg:flex-row items-center">
          {/* Image container: remove padding & rounded corners so it touches the edge */}
          <div className="flex items-center justify-center w-[54%]">
            <img
              src="src/assets/sideimage.svg"
              alt="Shopping app illustration"
              className="w-full object-contain"
            />
          </div>

          <div className="mx-auto ">
            <h1 className="text-3xl md:text-4xl font-bold text-gray-900">Log in to Exclusive</h1>
            <p className="mt-2 text-gray-600">Enter your details below</p>

            <form className="mt-8 space-y-5">
              <input
                type="text"
                placeholder="Email or Phone Number"
                className="w-full px-0 py-3 border-b border-gray-300 focus:outline-none focus:border-gray-500"
              />
              <input
                type="password"
                placeholder="Password"
                className="w-full px-0 py-3 border-b border-gray-300 focus:outline-none focus:border-gray-500"
              />

            <div className='flex justify-between'>
              <button
                type="submit"
                className="w-36 py-3 bg-violet-600 hover:bg-violet-700 text-white font-normal rounded-md transition"
              >
                Log In
              </button>
              <div className='flex justify-center items-center'>
                <a href=""> 
                    <p className=" text-sm text-[#8644DB] font-medium">Forgot Password?</p>
                </a>
              </div>
            </div>


            
            </form>

          </div>
        </div>
      </div>
    </section>

     <Footer />
    </>

  )
}

export default LoginPage;